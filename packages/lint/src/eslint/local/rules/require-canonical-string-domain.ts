import { isSymbolFromDefaultLibrary } from "@typescript-eslint/type-utils";
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import { isIntrinsicNeverType, isIntrinsicNumberType, isIntrinsicUndefinedType, isSymbolFlagSet } from "ts-api-utils";
import ts from "typescript";

import { createRule } from "../shared/create-rule.ts";
import {
	declarationContainer,
	domainMemberValue,
	initializer,
	isStringDomainUnion,
	isStringLiteral,
	isStringTupleType,
	objectNameForType,
	pascalCaseName,
	stringDomainObject,
	upperCaseName,
	valueUnionQueries,
} from "../shared/finite-domains.ts";

import type { ESTree } from "../types.ts";
import type { ParserServicesWithTypeInformation, TSESLint } from "@typescript-eslint/utils";

const keyUtilityNames = { Omit: true, Pick: true, Record: true } satisfies Record<string, true>;

const messages = {
	companionType: "Declare the matching PascalCase type beside the object as (typeof OBJECT)[keyof typeof OBJECT].",
	constObject: "Initialize the domain object with an object literal asserted as const. Use satisfies instead of another type assertion.",
	domainMember: "Domain members must be explicit UPPER_CASE identifier properties with nonempty string literal values. Spreads, computed keys, shorthand, methods and calculated or nested values are not allowed.",
	domainName: "Use matching PascalCase type and UPPER_CASE object names, such as InvoiceStatus and INVOICE_STATUS.",
	duplicateValue: "Domain value '{{value}}' is already declared. Give each member a unique string value.",
	emptyDomain: "A string domain must declare at least one member.",
	exportVisibility: "The domain object and its companion type must have matching export visibility.",
	literalUnion: "Declare this finite string domain with a module-level UPPER_CASE const object as const and its matching PascalCase value-union type instead of an explicit finite string union.",
	mismatchedObject: "The value query and keyof query must resolve to the same domain object binding.",
	moduleConst: "Declare the domain object as a module-level const binding.",
	tupleUnion: "Use a UPPER_CASE const object as const and its matching PascalCase value-union type instead of a tuple-derived string domain.",
};

type Context = TSESLint.RuleContext<keyof typeof messages, []>;

class StringDomainAnalysis {
	readonly #context: Context;
	readonly #services: ParserServicesWithTypeInformation;
	readonly #checker: ts.TypeChecker;
	readonly #exports: readonly ts.Symbol[];
	readonly #validatedObjects = new Set<ESTree.VariableDeclarator>();
	readonly #validatedPairs = new Map<ESTree.VariableDeclarator, Set<ESTree.TSTypeAliasDeclaration>>();

	public constructor(context: Context) {
		this.#context = context;
		this.#services = ESLintUtils.getParserServices(context);
		this.#checker = this.#services.program.getTypeChecker();
		const symbol = this.#services.getSymbolAtLocation(context.sourceCode.ast);
		this.#exports = symbol === undefined ? [] : this.#checker.getExportsOfModule(symbol);
	}

	public validateIndex(node: ESTree.TSIndexedAccessType): void {
		if (isIntrinsicNumberType(this.#services.getTypeAtLocation(node.indexType))) {
			if (isStringTupleType(this.#services.getTypeAtLocation(node.objectType), this.#checker)) {
				this.#context.report({ messageId: "tupleUnion", node });
			}
		} else {
			this.#validateObjectIndex(node);
		}
	}

	public validateUnion(node: ESTree.TSUnionType): void {
		if (!this.#isExplicitStringDomainUnion(node) || this.#isUtilityKeyUnion(node) ||
			node.parent.type === AST_NODE_TYPES.TSUnionType && this.#isExplicitStringDomainUnion(node.parent)) { return; }

		this.#context.report({ messageId: "literalUnion", node });
	}

	public validateDeclaration(node: ESTree.VariableDeclarator): void {
		if (!this.#isStringDomainCandidate(node)) { return; }

		const alias = this.#companionFor(node);

		if (alias !== undefined && alias.typeAnnotation.type !== AST_NODE_TYPES.TSTypeLiteral) { this.#validatePair(node, alias); }
	}

	#compilerSymbol(symbol: ts.Symbol | undefined): ts.Symbol | undefined {
		if (symbol === undefined) { return undefined; }

		return this.#checker.getExportSymbolOfSymbol(isSymbolFlagSet(symbol, ts.SymbolFlags.Alias)
			? this.#checker.getAliasedSymbol(symbol) : symbol);
	}

	#symbolAt(node: ESTree.Node): ts.Symbol | undefined {
		return this.#compilerSymbol(this.#services.getSymbolAtLocation(node));
	}

	#isExported(node: ESTree.Node, isValue: boolean): boolean {
		const symbol = this.#symbolAt(node);

		return symbol !== undefined && this.#exports.some((exported) => {
			return this.#compilerSymbol(exported) === symbol && (!isValue ||
				exported.declarations?.some((declaration) => !ts.isExportSpecifier(declaration) || !declaration.isTypeOnly && !declaration.parent.parent.isTypeOnly) === true);
		});
	}

	#declarationNode(symbol: ts.Symbol | undefined): ESTree.Node | undefined {
		const declarations = symbol?.getDeclarations();
		const declaration = declarations?.length === 1 ? declarations[0] : undefined;

		return declaration !== undefined && this.#services.tsNodeToESTreeNodeMap.has(declaration)
			? this.#services.tsNodeToESTreeNodeMap.get(declaration) : undefined;
	}

	#isUtilityKeyUnion(node: ESTree.TSUnionType): boolean {
		let current: ESTree.TypeNode = node;

		while (current.parent.type === AST_NODE_TYPES.TSUnionType) { current = current.parent; }

		const parameters = current.parent;

		if (parameters.type === AST_NODE_TYPES.TSIndexedAccessType) { return parameters.indexType === current; }

		if (parameters.type !== AST_NODE_TYPES.TSTypeParameterInstantiation ||
			parameters.parent.type !== AST_NODE_TYPES.TSTypeReference ||
			parameters.parent.typeName.type !== AST_NODE_TYPES.Identifier) { return false; }

		const { typeName } = parameters.parent;

		return Object.hasOwn(keyUtilityNames, typeName.name) && parameters.params[typeName.name === "Record" ? 0 : 1] === current &&
			isSymbolFromDefaultLibrary(this.#services.program, this.#symbolAt(typeName));
	}

	#isExplicitStringDomainUnion(node: ESTree.TSUnionType): boolean {
		if (!isStringDomainUnion(this.#services.getTypeAtLocation(node))) { return false; }

		let stringBranches = 0;

		for (const part of node.types) {
			const type = this.#services.getTypeAtLocation(part);

			if (!isIntrinsicUndefinedType(type) && !isIntrinsicNeverType(type)) { stringBranches += 1; }

			if (stringBranches > 1) { return true; }
		}

		return false;
	}

	#isStringDomainCandidate(declaration: ESTree.VariableDeclarator): boolean {
		const object = stringDomainObject(declaration, this.#context.sourceCode);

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

	#validateMember(property: ESTree.ObjectLiteralElement, values: Set<string>): void {
		const value = domainMemberValue(property);

		if (value === undefined) {
			this.#context.report({ messageId: "domainMember", node: property });

			return;
		}

		if (property.type === AST_NODE_TYPES.Property && values.has(value)) {
			this.#context.report({ data: { value }, messageId: "duplicateValue", node: property.value });
		}

		values.add(value);
	}

	#validateMembers(object: ESTree.ObjectExpression): void {
		const values = new Set<string>();

		if (object.properties.length === 0) { this.#context.report({ messageId: "emptyDomain", node: object }); }

		for (const property of object.properties) { this.#validateMember(property, values); }
	}

	#validateObject(declaration: ESTree.VariableDeclarator): void {
		if (this.#validatedObjects.has(declaration)) { return; }

		this.#validatedObjects.add(declaration);

		if (declaration.parent.kind !== "const" || declarationContainer(declaration.parent).type !== AST_NODE_TYPES.Program) {
			this.#context.report({ messageId: "moduleConst", node: declaration.id });
		}

		const value = declaration.init === null ? undefined : initializer(declaration.init);

		if (value?.expression.type !== AST_NODE_TYPES.ObjectExpression || !value.hasConstAssertion) {
			this.#context.report({ messageId: "constObject", node: declaration.init ?? declaration.id });
		}

		if (value?.expression.type === AST_NODE_TYPES.ObjectExpression) { this.#validateMembers(value.expression); }
	}

	#companionFor(declaration: ESTree.VariableDeclarator): ESTree.TSTypeAliasDeclaration | undefined {
		if (declaration.id.type !== AST_NODE_TYPES.Identifier) { return undefined; }

		const { name } = declaration.id;
		const location = this.#services.esTreeNodeToTSNodeMap.get(declaration);
		const symbols = this.#checker.getSymbolsInScope(location, ts.SymbolFlags.Type);

		for (const symbol of symbols) {
			const alias = this.#declarationNode(symbol);

			if (alias?.type === AST_NODE_TYPES.TSTypeAliasDeclaration && pascalCaseName.test(alias.id.name) &&
				objectNameForType(alias.id.name) === name && declarationContainer(alias) === declarationContainer(declaration.parent)) { return alias; }
		}

		return undefined;
	}

	#validatePairContract(declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
		if (declaration.id.type !== AST_NODE_TYPES.Identifier || !pascalCaseName.test(alias.id.name) ||
			!upperCaseName.test(declaration.id.name) || objectNameForType(alias.id.name) !== declaration.id.name) {
			this.#context.report({ messageId: "domainName", node: alias.id });
		}

		const query = alias.typeAnnotation.type === AST_NODE_TYPES.TSIndexedAccessType ? valueUnionQueries(alias.typeAnnotation) : undefined;
		const symbol = this.#symbolAt(declaration.id);

		if (query === undefined || declarationContainer(alias).type !== AST_NODE_TYPES.Program ||
			this.#symbolAt(query.object) !== symbol || this.#symbolAt(query.keys) !== symbol) {
			this.#context.report({ messageId: "companionType", node: alias.id });
		}

		if (this.#isExported(declaration.id, true) !== this.#isExported(alias.id, false)) {
			this.#context.report({ messageId: "exportVisibility", node: alias.id });
		}
	}

	#validatePair(declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
		const aliases = this.#validatedPairs.get(declaration) ?? new Set<ESTree.TSTypeAliasDeclaration>();

		if (aliases.has(alias) || declaration.id.type !== AST_NODE_TYPES.Identifier) { return; }

		aliases.add(alias);
		this.#validatedPairs.set(declaration, aliases);
		this.#validateObject(declaration);
		this.#validatePairContract(declaration, alias);
	}

	#validateIndexedPair(node: ESTree.TSIndexedAccessType, declaration: ESTree.VariableDeclarator): void {
		this.#validateObject(declaration);
		const alias = node.parent.type === AST_NODE_TYPES.TSTypeAliasDeclaration ? node.parent : this.#companionFor(declaration);

		if (alias === undefined) {
			this.#context.report({ messageId: "companionType", node });
		} else {
			this.#validatePair(declaration, alias);
		}
	}

	#validateObjectIndex(node: ESTree.TSIndexedAccessType): void {
		const queries = valueUnionQueries(node);

		if (queries === undefined) { return; }

		const declaration = this.#declarationNode(this.#symbolAt(queries.object));

		if (declaration?.type !== AST_NODE_TYPES.VariableDeclarator || !this.#isStringDomainCandidate(declaration)) { return; }

		if (this.#symbolAt(queries.keys) !== this.#symbolAt(queries.object)) {
			this.#context.report({ messageId: "mismatchedObject", node: node.indexType });
		}

		this.#validateIndexedPair(node, declaration);
	}
}

export const requireCanonicalStringDomainRule = createRule<[], keyof typeof messages>({
	create(context) {
		if (/\.d\.[cm]?ts$/u.test(context.filename)) { return {}; }

		const analysis = new StringDomainAnalysis(context);

		return {
			TSIndexedAccessType: analysis.validateIndex.bind(analysis),
			TSUnionType: analysis.validateUnion.bind(analysis),
			VariableDeclarator: analysis.validateDeclaration.bind(analysis),
		};
	},
	meta: {
		defaultOptions: [],
		docs: { description: "Require finite string domains to use a named const object and its derived value-union type.", requiresTypeChecking: true },
		messages,
		schema: [],
		type: "problem",
	},
	name: "require-canonical-string-domain",
});
