import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import {
	declarationContainer,
	initializer,
	localDeclarator,
	objectNameForType,
	pascalCaseName,
	queriedIdentifier,
	upperCaseName,
	valueUnionQueries,
} from "../shared/finite-domains.ts";
import { resolveVariable } from "../shared/scope.ts";
import {
	type TypeAliasEnvironment,
	createTypeAliasEnvironment,
	doesResolvedTypeMatch,
	visibleTypeAlias,
} from "../shared/type-alias-resolution.ts";

import type { CreateRule, ESTree, SourceCode, Variable } from "../types.ts";

function isLiteralStringUnion(node: ESTree.TypeNode): boolean {
	return node.type === AST_NODE_TYPES.TSLiteralType && node.literal.type === AST_NODE_TYPES.Literal &&
		typeof node.literal.value === "string" ||
		node.type === AST_NODE_TYPES.TSUnionType && node.types.every(isLiteralStringUnion);
}

function isStringTupleType(node: ESTree.TypeNode, environment: TypeAliasEnvironment): boolean {
	return doesResolvedTypeMatch(node, environment, (resolved, matches) => {
		if (resolved.type === AST_NODE_TYPES.TSTypeOperator && resolved.operator === "readonly") {
			return resolved.typeAnnotation !== undefined && matches(resolved.typeAnnotation);
		}

		return resolved.type === AST_NODE_TYPES.TSTupleType && resolved.elementTypes.length > 0 &&
			resolved.elementTypes.every((element) => doesResolvedTypeMatch(
				element.type === AST_NODE_TYPES.TSNamedTupleMember ? element.elementType : element,
				environment,
				isLiteralStringUnion,
			));
	});
}

function isStringTupleValue(
	identifier: ESTree.Identifier,
	sourceCode: SourceCode,
	environment: TypeAliasEnvironment,
	seen: Set<Variable>,
): boolean {
	const variable = resolveVariable(sourceCode, identifier);
	const declaration = localDeclarator(variable);

	if (variable === null || declaration === null || seen.has(variable)) { return false; }

	seen.add(variable);

	if (declaration.id.type === AST_NODE_TYPES.Identifier && declaration.id.typeAnnotation !== undefined) {
		return isStringTupleType(declaration.id.typeAnnotation.typeAnnotation, environment);
	}

	if (declaration.init === null) { return false; }

	const value = initializer(declaration.init);

	if (value.expression.type === AST_NODE_TYPES.Identifier && declaration.parent.kind === "const") {
		return isStringTupleValue(value.expression, sourceCode, environment, seen);
	}

	return value.hasConstAssertion && value.expression.type === AST_NODE_TYPES.ArrayExpression &&
		value.expression.elements.length > 0 && value.expression.elements.every((element) =>
			element?.type === AST_NODE_TYPES.Literal && typeof element.value === "string",
		);
}

function looksLikeDomainObject(node: ESTree.ObjectExpression): boolean {
	return node.properties.length > 0 && node.properties.every((property) =>
		property.type === AST_NODE_TYPES.Property && !property.computed && !property.method &&
		property.kind === "init" && !property.shorthand && property.key.type === AST_NODE_TYPES.Identifier &&
		upperCaseName.test(property.key.name) && property.value.type === AST_NODE_TYPES.Literal &&
		typeof property.value.value === "string",
	);
}

export const requireCanonicalStringDomainRule: CreateRule = {
	meta: {
		type: "problem",
		docs: { description: "Require finite string domains to use a named const object and its derived value-union type." },
		schema: [],
		messages: {
			literalUnion: "Declare this finite string domain with a module-level UPPER_CASE const object as const and its matching PascalCase value-union type instead of a raw string-literal union.",
			tupleUnion: "Use a UPPER_CASE const object as const and its matching PascalCase value-union type instead of a tuple-derived string domain.",
			moduleConst: "Declare the domain object as a module-level const binding.",
			constObject: "Initialize the domain object with an object literal asserted as const. Use satisfies instead of another type assertion.",
			domainName: "Use matching PascalCase type and UPPER_CASE object names, such as InvoiceStatus and INVOICE_STATUS.",
			domainMember: "Domain members must be explicit UPPER_CASE identifier properties with nonempty string literal values. Spreads, computed keys, shorthand, methods and calculated or nested values are not allowed.",
			emptyDomain: "A string domain must declare at least one member.",
			duplicateValue: "Domain value '{{value}}' is already declared. Give each member a unique string value.",
			companionType: "Declare the matching PascalCase type beside the object as (typeof OBJECT)[keyof typeof OBJECT].",
			exportVisibility: "The domain object and its companion type must have matching export visibility.",
			mismatchedObject: "The value query and keyof query must resolve to the same domain object binding.",
		},
	},
	create(context) {
		let environment: TypeAliasEnvironment | null = null;
		const declarations: ESTree.VariableDeclarator[] = [];
		const indexedTypes: ESTree.TSIndexedAccessType[] = [];

		return {
			Program(node) {
				environment = createTypeAliasEnvironment(node, context.sourceCode.visitorKeys);
			},
			TSUnionType(node) {
				if (!isLiteralStringUnion(node) ||
					node.parent.type === AST_NODE_TYPES.TSUnionType && isLiteralStringUnion(node.parent)) { return; }

				context.report({ node, messageId: "literalUnion" });
			},
			VariableDeclarator(node) {
				declarations.push(node);
			},
			TSIndexedAccessType(node) {
				indexedTypes.push(node);
			},
			"Program:exit"(program) {
				if (environment === null) { return; }

				const types = environment;
				const exportedValues = new Set<Variable>();
				const exportedTypes = new Set<ESTree.TSTypeAliasDeclaration>();
				const validatedObjects = new Set<ESTree.VariableDeclarator>();
				const validatedPairs = new Map<ESTree.VariableDeclarator, Set<ESTree.TSTypeAliasDeclaration>>();

				for (const statement of program.body) {
					if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration && statement.declaration.type === AST_NODE_TYPES.Identifier) {
						const variable = resolveVariable(context.sourceCode, statement.declaration);

						if (variable !== null) { exportedValues.add(variable); }
					}

					if (statement.type !== AST_NODE_TYPES.ExportNamedDeclaration || statement.source !== null) { continue; }

					for (const specifier of statement.specifiers) {
						if (specifier.local.type !== AST_NODE_TYPES.Identifier) { continue; }

						const alias = visibleTypeAlias(specifier.local.name, specifier, types);

						if (alias !== null) { exportedTypes.add(alias); }

						if (statement.exportKind === "type" || specifier.exportKind === "type") { continue; }

						const variable = resolveVariable(context.sourceCode, specifier.local);

						if (variable !== null) { exportedValues.add(variable); }
					}
				}

				function validateObject(declaration: ESTree.VariableDeclarator): void {
					if (validatedObjects.has(declaration)) { return; }

					validatedObjects.add(declaration);

					if (declaration.parent.kind !== "const" || declarationContainer(declaration.parent).type !== AST_NODE_TYPES.Program) {
						context.report({ node: declaration.id, messageId: "moduleConst" });
					}

					const value = declaration.init === null ? null : initializer(declaration.init);

					if (value?.expression.type !== AST_NODE_TYPES.ObjectExpression || !value.hasConstAssertion) {
						context.report({ node: declaration.init ?? declaration.id, messageId: "constObject" });
					}

					if (value?.expression.type !== AST_NODE_TYPES.ObjectExpression) { return; }

					if (value.expression.properties.length === 0) {
						context.report({ node: value.expression, messageId: "emptyDomain" });
					}

					const values = new Set<string>();

					for (const property of value.expression.properties) {
						if (property.type !== AST_NODE_TYPES.Property || property.computed || property.method ||
							property.kind !== "init" || property.shorthand || property.key.type !== AST_NODE_TYPES.Identifier ||
							!upperCaseName.test(property.key.name) || property.value.type !== AST_NODE_TYPES.Literal ||
							typeof property.value.value !== "string" || property.value.value.length === 0) {
							context.report({ node: property, messageId: "domainMember" });
							continue;
						}

						if (values.has(property.value.value)) {
							context.report({ node: property.value, messageId: "duplicateValue", data: { value: property.value.value } });
						}

						values.add(property.value.value);
					}
				}

				function validatePair(declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
					const aliases = validatedPairs.get(declaration) ?? new Set<ESTree.TSTypeAliasDeclaration>();

					if (aliases.has(alias) || declaration.id.type !== AST_NODE_TYPES.Identifier) { return; }

					aliases.add(alias);
					validatedPairs.set(declaration, aliases);
					validateObject(declaration);

					if (!pascalCaseName.test(alias.id.name) || !upperCaseName.test(declaration.id.name) ||
						objectNameForType(alias.id.name) !== declaration.id.name) {
						context.report({ node: alias.id, messageId: "domainName" });
					}

					const query = alias.typeAnnotation.type === AST_NODE_TYPES.TSIndexedAccessType
						? valueUnionQueries(alias.typeAnnotation) : null;
					const variable = resolveVariable(context.sourceCode, declaration.id);

					if (declarationContainer(alias).type !== AST_NODE_TYPES.Program || query === null ||
						resolveVariable(context.sourceCode, query.object) !== variable ||
						resolveVariable(context.sourceCode, query.keys) !== variable) {
						context.report({ node: alias.id, messageId: "companionType" });
					}

					const valueExported = declaration.parent.parent.type === AST_NODE_TYPES.ExportNamedDeclaration ||
						variable !== null && exportedValues.has(variable);
					const typeExported = alias.parent.type === AST_NODE_TYPES.ExportNamedDeclaration || exportedTypes.has(alias);

					if (valueExported !== typeExported) {
						context.report({ node: alias.id, messageId: "exportVisibility" });
					}
				}

				function companionFor(declaration: ESTree.VariableDeclarator): ESTree.TSTypeAliasDeclaration | undefined {
					if (declaration.id.type !== AST_NODE_TYPES.Identifier) { return undefined; }

					const name = declaration.id.name;

					return types.aliases.find((alias) => pascalCaseName.test(alias.id.name) &&
						objectNameForType(alias.id.name) === name &&
						declarationContainer(alias) === declarationContainer(declaration.parent) &&
						visibleTypeAlias(alias.id.name, declaration, types) === alias,
					);
				}

				for (const node of indexedTypes) {
					if (node.indexType.type === AST_NODE_TYPES.TSNumberKeyword) {
						const identifier = queriedIdentifier(node.objectType);

						if (isStringTupleType(node.objectType, types) || identifier !== null &&
							isStringTupleValue(identifier, context.sourceCode, types, new Set())) {
							context.report({ node, messageId: "tupleUnion" });
						}

						continue;
					}

					const queries = valueUnionQueries(node);

					if (queries === null) { continue; }

					const variable = resolveVariable(context.sourceCode, queries.object);
					const declaration = localDeclarator(variable);

					if (declaration === null) { continue; }

					validateObject(declaration);

					if (resolveVariable(context.sourceCode, queries.keys) !== variable) {
						context.report({ node: node.indexType, messageId: "mismatchedObject" });
					}

					const alias = node.parent.type === AST_NODE_TYPES.TSTypeAliasDeclaration
						? node.parent : companionFor(declaration);

					if (alias === undefined) {
						context.report({ node, messageId: "companionType" });
					} else {
						validatePair(declaration, alias);
					}
				}

				for (const declaration of declarations) {
					if (declaration.init === null) { continue; }

					const value = initializer(declaration.init);

					if (value.expression.type !== AST_NODE_TYPES.ObjectExpression || !looksLikeDomainObject(value.expression)) { continue; }

					const alias = companionFor(declaration);

					if (alias !== undefined) { validatePair(declaration, alias); }
				}
			},
		};
	},
};
