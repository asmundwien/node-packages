import { AST_NODE_TYPES, TSESLint } from "@typescript-eslint/utils";

import { resolveVariable } from "./scope.ts";

import type { ESTree, SourceCode, Variable } from "../types.ts";

export const upperCaseName = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;
export const pascalCaseName = /^[A-Z][A-Za-z0-9]*$/;
const domainObjects = new WeakMap<SourceCode, WeakMap<ESTree.ObjectExpression, boolean>>();

export function objectNameForType(name: string): string {
	return name.replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/([a-z0-9])([A-Z])/g, "$1_$2").toUpperCase();
}

export function localDeclarator(variable: Variable | null): ESTree.VariableDeclarator | null {
	if (variable?.defs.length !== 1) { return null; }

	const [definition] = variable.defs;

	return definition?.type === TSESLint.Scope.DefinitionType.Variable &&
		definition.node.id.type === AST_NODE_TYPES.Identifier ? definition.node : null;
}

export function initializer(expression: ESTree.Expression): {
	readonly expression: ESTree.Expression;
	readonly hasConstAssertion: boolean;
} {
	let current = expression;
	let hasConstAssertion = false;
	let hasOtherAssertion = false;

	while (
		current.type === AST_NODE_TYPES.TSAsExpression ||
		current.type === AST_NODE_TYPES.TSTypeAssertion ||
		current.type === AST_NODE_TYPES.TSSatisfiesExpression
	) {
		if (current.type !== AST_NODE_TYPES.TSSatisfiesExpression) {
			if (
				current.typeAnnotation.type === AST_NODE_TYPES.TSTypeReference &&
				current.typeAnnotation.typeName.type === AST_NODE_TYPES.Identifier &&
				current.typeAnnotation.typeName.name === "const"
			) {
				hasConstAssertion = true;
			} else {
				hasOtherAssertion = true;
			}
		}

		current = current.expression;
	}

	return { expression: current, hasConstAssertion: hasConstAssertion && !hasOtherAssertion };
}

export function declarationContainer(node: ESTree.Node): ESTree.Node {
	const parent = node.parent;

	if (parent === undefined) { return node; }

	return parent.type === AST_NODE_TYPES.ExportNamedDeclaration ||
		parent.type === AST_NODE_TYPES.ExportDefaultDeclaration ? parent.parent : parent;
}

export function queriedIdentifier(node: ESTree.TypeNode): ESTree.Identifier | null {
	return node.type === AST_NODE_TYPES.TSTypeQuery && node.exprName.type === AST_NODE_TYPES.Identifier
		? node.exprName : null;
}

export function valueUnionQueries(node: ESTree.TSIndexedAccessType): {
	readonly object: ESTree.Identifier;
	readonly keys: ESTree.Identifier;
} | null {
	const object = queriedIdentifier(node.objectType);

	if (object === null || node.indexType.type !== AST_NODE_TYPES.TSTypeOperator ||
		node.indexType.operator !== "keyof" || node.indexType.typeAnnotation === undefined) {
		return null;
	}

	const keys = queriedIdentifier(node.indexType.typeAnnotation);

	return keys === null ? null : { object, keys };
}

export function isCanonicalDomainProperty(sourceCode: SourceCode, property: ESTree.Property): boolean {
	if (property.parent.type !== AST_NODE_TYPES.ObjectExpression) { return false; }

	const object = property.parent;
	let objects = domainObjects.get(sourceCode);

	if (objects === undefined) {
		objects = new WeakMap();
		domainObjects.set(sourceCode, objects);
	}

	const cached = objects.get(object);

	if (cached !== undefined) { return cached; }

	let expression: ESTree.Expression = object;

	while (
		expression.parent.type === AST_NODE_TYPES.TSAsExpression ||
		expression.parent.type === AST_NODE_TYPES.TSTypeAssertion ||
		expression.parent.type === AST_NODE_TYPES.TSSatisfiesExpression
	) {
		expression = expression.parent;
	}

	const declaration = expression.parent;
	const values = new Set<string>();
	const hasCanonicalMembers = object.properties.length > 0 && object.properties.every((member) => {
		if (member.type !== AST_NODE_TYPES.Property || member.computed || member.method || member.shorthand ||
			member.kind !== "init" || member.key.type !== AST_NODE_TYPES.Identifier || !upperCaseName.test(member.key.name) ||
			member.value.type !== AST_NODE_TYPES.Literal || typeof member.value.value !== "string" ||
			member.value.value.length === 0 || values.has(member.value.value)) { return false; }

		values.add(member.value.value);
		return true;
	});

	let canonical = false;

	if (declaration.type === AST_NODE_TYPES.VariableDeclarator && declaration.id.type === AST_NODE_TYPES.Identifier &&
		declaration.init === expression && declaration.parent.kind === "const" &&
		declarationContainer(declaration.parent).type === AST_NODE_TYPES.Program &&
		upperCaseName.test(declaration.id.name) && initializer(expression).hasConstAssertion && hasCanonicalMembers) {
		const variable = resolveVariable(sourceCode, declaration.id);
		const objectName = declaration.id.name;

		canonical = variable?.references.some((reference) => {
			const query = reference.identifier.parent;

			if (query.type !== AST_NODE_TYPES.TSTypeQuery || query.parent.type !== AST_NODE_TYPES.TSIndexedAccessType ||
				query.parent.objectType !== query || query.parent.parent.type !== AST_NODE_TYPES.TSTypeAliasDeclaration) { return false; }

			const alias = query.parent.parent;
			const queries = valueUnionQueries(query.parent);

			return declarationContainer(alias).type === AST_NODE_TYPES.Program && pascalCaseName.test(alias.id.name) &&
				objectNameForType(alias.id.name) === objectName && queries !== null &&
				resolveVariable(sourceCode, queries.object) === variable && resolveVariable(sourceCode, queries.keys) === variable;
		}) === true;
	}

	objects.set(object, canonical);
	return canonical;
}
