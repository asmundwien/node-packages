import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import {
	declarationContainer,
	domainMemberValue,
	initializer,
	isStringDomainUnion,
	isStringLiteral,
	isStringTupleType,
	isStringTupleValue,
	localDeclarator,
	objectNameForType,
	pascalCaseName,
	queriedIdentifier,
	stringDomainObject,
	upperCaseName,
	valueUnionQueries,
} from "../shared/finite-domains.ts";
import { resolveVariable } from "../shared/resolve-variable.ts";
import {
	type TypeAliasEnvironment,
	createTypeAliasEnvironment,
	hasVisibleTypeBinding,
	visibleTypeAlias,
} from "../shared/type-alias-resolution.ts";

import type { Context, CreateRule, ESTree, SourceCode, Variable } from "../types.ts";

const keyUtilityNames = new Set(["Pick", "Omit", "Record"]);

interface DomainAnalysis {
	readonly context: Context;
	readonly environment: TypeAliasEnvironment;
	readonly exportedTypes: Set<ESTree.TSTypeAliasDeclaration>;
	readonly exportedValues: Set<Variable>;
	readonly validatedObjects: Set<ESTree.VariableDeclarator>;
	readonly validatedPairs: Map<ESTree.VariableDeclarator, Set<ESTree.TSTypeAliasDeclaration>>;
}

function isUtilityKeyUnion(node: ESTree.TSUnionType, environment: TypeAliasEnvironment): boolean {
	let current: ESTree.TypeNode = node;

	while (current.parent.type === AST_NODE_TYPES.TSUnionType) { current = current.parent; }

	const parameters = current.parent;

	if (parameters.type === AST_NODE_TYPES.TSIndexedAccessType) { return parameters.indexType === current; }

	if (parameters.type !== AST_NODE_TYPES.TSTypeParameterInstantiation ||
		parameters.parent.type !== AST_NODE_TYPES.TSTypeReference ||
		parameters.parent.typeName.type !== AST_NODE_TYPES.Identifier) { return false; }

	const { name } = parameters.parent.typeName;

	return keyUtilityNames.has(name) &&
		parameters.params[name === "Record" ? 0 : 1] === current && !hasVisibleTypeBinding(name, parameters.parent, environment);
}

function isStringDomainCandidate(declaration: ESTree.VariableDeclarator, sourceCode: SourceCode): boolean {
	const object = stringDomainObject(declaration, sourceCode);

	if (object === undefined) { return false; }

	if (object.properties.length === 0) {
		return declaration.init !== null && initializer(declaration.init).hasConstAssertion &&
			declaration.id.type === AST_NODE_TYPES.Identifier && upperCaseName.test(declaration.id.name);
	}

	return object.properties.some((property) => {
		return property.type === AST_NODE_TYPES.Property && (isStringLiteral(property.value) ||
			property.value.type === AST_NODE_TYPES.BinaryExpression && property.value.operator === "+" &&
			(isStringLiteral(property.value.left) || isStringLiteral(property.value.right)));
	});
}

function collectNamedExports(analysis: DomainAnalysis, statement: ESTree.ExportNamedDeclarationWithoutSource): void {
	for (const specifier of statement.specifiers) {
		const alias = visibleTypeAlias(specifier.local.name, specifier, analysis.environment);

		if (alias !== null) { analysis.exportedTypes.add(alias); }

		if (statement.exportKind === "type" || specifier.exportKind === "type") { continue; }

		const variable = resolveVariable(analysis.context.sourceCode, specifier.local);

		if (variable !== null) { analysis.exportedValues.add(variable); }
	}
}

function collectExports(analysis: DomainAnalysis, program: ESTree.Program): void {
	for (const statement of program.body) {
		if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration && statement.declaration.type === AST_NODE_TYPES.Identifier) {
			const variable = resolveVariable(analysis.context.sourceCode, statement.declaration);

			if (variable !== null) { analysis.exportedValues.add(variable); }
		}

		if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration && statement.source === null) { collectNamedExports(analysis, statement); }
	}
}

function validateMember(context: Context, property: ESTree.ObjectLiteralElement, values: Set<string>): void {
	const value = domainMemberValue(property);

	if (value === undefined) {
		context.report({ messageId: "domainMember", node: property });

		return;
	}

	if (property.type === AST_NODE_TYPES.Property && values.has(value)) {
		context.report({ data: { value }, messageId: "duplicateValue", node: property.value });
	}

	values.add(value);
}

function validateMembers(context: Context, object: ESTree.ObjectExpression): void {
	const values = new Set<string>();

	if (object.properties.length === 0) { context.report({ messageId: "emptyDomain", node: object }); }

	for (const property of object.properties) { validateMember(context, property, values); }
}

function validateObject(analysis: DomainAnalysis, declaration: ESTree.VariableDeclarator): void {
	if (analysis.validatedObjects.has(declaration)) { return; }

	analysis.validatedObjects.add(declaration);

	if (declaration.parent.kind !== "const" || declarationContainer(declaration.parent).type !== AST_NODE_TYPES.Program) {
		analysis.context.report({ messageId: "moduleConst", node: declaration.id });
	}

	const value = declaration.init === null ? undefined : initializer(declaration.init);

	if (value?.expression.type !== AST_NODE_TYPES.ObjectExpression || !value.hasConstAssertion) {
		analysis.context.report({ messageId: "constObject", node: declaration.init ?? declaration.id });
	}

	if (value?.expression.type === AST_NODE_TYPES.ObjectExpression) { validateMembers(analysis.context, value.expression); }
}

function companionFor(analysis: DomainAnalysis, declaration: ESTree.VariableDeclarator): ESTree.TSTypeAliasDeclaration | undefined {
	if (declaration.id.type !== AST_NODE_TYPES.Identifier) { return undefined; }

	const { name } = declaration.id;

	return analysis.environment.aliases.find((alias) => {
		return pascalCaseName.test(alias.id.name) && objectNameForType(alias.id.name) === name &&
			declarationContainer(alias) === declarationContainer(declaration.parent) &&
			visibleTypeAlias(alias.id.name, declaration, analysis.environment) === alias;
	});
}

function validatePairNames(context: Context, declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
	if (declaration.id.type !== AST_NODE_TYPES.Identifier || !pascalCaseName.test(alias.id.name) ||
		!upperCaseName.test(declaration.id.name) || objectNameForType(alias.id.name) !== declaration.id.name) {
		context.report({ messageId: "domainName", node: alias.id });
	}
}

function validatePairContract(analysis: DomainAnalysis, declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
	const query = alias.typeAnnotation.type === AST_NODE_TYPES.TSIndexedAccessType ? valueUnionQueries(alias.typeAnnotation) : undefined;
	const variable = declaration.id.type === AST_NODE_TYPES.Identifier ? resolveVariable(analysis.context.sourceCode, declaration.id) : undefined;

	if (query === undefined || declarationContainer(alias).type !== AST_NODE_TYPES.Program ||
		resolveVariable(analysis.context.sourceCode, query.object) !== variable ||
		resolveVariable(analysis.context.sourceCode, query.keys) !== variable) {
		analysis.context.report({ messageId: "companionType", node: alias.id });
	}

	const isValueExported = declaration.parent.parent.type === AST_NODE_TYPES.ExportNamedDeclaration ||
		variable !== null && variable !== undefined && analysis.exportedValues.has(variable);

	const isTypeExported = alias.parent.type === AST_NODE_TYPES.ExportNamedDeclaration || analysis.exportedTypes.has(alias);

	if (isValueExported !== isTypeExported) { analysis.context.report({ messageId: "exportVisibility", node: alias.id }); }
}

function validatePair(analysis: DomainAnalysis, declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
	const aliases = analysis.validatedPairs.get(declaration) ?? new Set<ESTree.TSTypeAliasDeclaration>();

	if (aliases.has(alias) || declaration.id.type !== AST_NODE_TYPES.Identifier) { return; }

	aliases.add(alias);
	analysis.validatedPairs.set(declaration, aliases);
	validateObject(analysis, declaration);

	validatePairNames(analysis.context, declaration, alias);
	validatePairContract(analysis, declaration, alias);
}

function validateTupleIndex(analysis: DomainAnalysis, node: ESTree.TSIndexedAccessType): void {
	const identifier = queriedIdentifier(node.objectType);

	if (isStringTupleType(node.objectType, analysis.environment) || identifier !== undefined &&
		isStringTupleValue(identifier, analysis.context.sourceCode, analysis.environment)) {
		analysis.context.report({ messageId: "tupleUnion", node });
	}
}

function validateIndexedPair(analysis: DomainAnalysis, node: ESTree.TSIndexedAccessType, declaration: ESTree.VariableDeclarator): void {
	validateObject(analysis, declaration);

	const alias = node.parent.type === AST_NODE_TYPES.TSTypeAliasDeclaration ? node.parent : companionFor(analysis, declaration);

	if (alias === undefined) {
		analysis.context.report({ messageId: "companionType", node });
	} else {
		validatePair(analysis, declaration, alias);
	}
}

function validateObjectIndex(analysis: DomainAnalysis, node: ESTree.TSIndexedAccessType): void {
	const queries = valueUnionQueries(node);

	if (queries === undefined) { return; }

	const variable = resolveVariable(analysis.context.sourceCode, queries.object);
	const declaration = localDeclarator(variable);

	if (declaration === undefined || !isStringDomainCandidate(declaration, analysis.context.sourceCode)) { return; }

	if (resolveVariable(analysis.context.sourceCode, queries.keys) !== variable) {
		analysis.context.report({ messageId: "mismatchedObject", node: node.indexType });
	}

	validateIndexedPair(analysis, node, declaration);
}

function validateDeclaration(analysis: DomainAnalysis, declaration: ESTree.VariableDeclarator): void {
	if (!isStringDomainCandidate(declaration, analysis.context.sourceCode)) { return; }

	const alias = companionFor(analysis, declaration);

	if (alias !== undefined && alias.typeAnnotation.type !== AST_NODE_TYPES.TSTypeLiteral) {
		validatePair(analysis, declaration, alias);
	}
}

export const requireCanonicalStringDomainRule: CreateRule = {
	create(context) {
		if (/\.d\.[cm]?ts$/u.test(context.filename)) { return {}; }

		let analysis: DomainAnalysis | undefined;

		return {
			Program(program) {
				analysis = {
					context,
					environment: createTypeAliasEnvironment(program, context.sourceCode.visitorKeys),
					exportedTypes: new Set(),
					exportedValues: new Set(),
					validatedObjects: new Set(),
					validatedPairs: new Map(),
				};
				collectExports(analysis, program);
			},
			TSIndexedAccessType(node) {
				if (analysis === undefined) { return; }

				if (node.indexType.type === AST_NODE_TYPES.TSNumberKeyword) {
					validateTupleIndex(analysis, node);
				} else {
					validateObjectIndex(analysis, node);
				}
			},
			TSUnionType(node) {
				if (analysis === undefined || !isStringDomainUnion(node) || isUtilityKeyUnion(node, analysis.environment) ||
					node.parent.type === AST_NODE_TYPES.TSUnionType && isStringDomainUnion(node.parent)) { return; }

				context.report({ messageId: "literalUnion", node });
			},
			VariableDeclarator(node) {
				if (analysis !== undefined) { validateDeclaration(analysis, node); }
			},
		};
	},
	meta: {
		docs: { description: "Require finite string domains to use a named const object and its derived value-union type." },
		messages: {
			companionType: "Declare the matching PascalCase type beside the object as (typeof OBJECT)[keyof typeof OBJECT].",
			constObject: "Initialize the domain object with an object literal asserted as const. Use satisfies instead of another type assertion.",
			domainMember: "Domain members must be explicit UPPER_CASE identifier properties with nonempty string literal values. Spreads, computed keys, shorthand, methods and calculated or nested values are not allowed.",
			domainName: "Use matching PascalCase type and UPPER_CASE object names, such as InvoiceStatus and INVOICE_STATUS.",
			duplicateValue: "Domain value '{{value}}' is already declared. Give each member a unique string value.",
			emptyDomain: "A string domain must declare at least one member.",
			exportVisibility: "The domain object and its companion type must have matching export visibility.",
			literalUnion: "Declare this finite string domain with a module-level UPPER_CASE const object as const and its matching PascalCase value-union type instead of a raw string-literal union.",
			mismatchedObject: "The value query and keyof query must resolve to the same domain object binding.",
			moduleConst: "Declare the domain object as a module-level const binding.",
			tupleUnion: "Use a UPPER_CASE const object as const and its matching PascalCase value-union type instead of a tuple-derived string domain.",
		},
		schema: [],
		type: "problem",
	},
};
