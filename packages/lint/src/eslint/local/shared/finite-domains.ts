import { AST_NODE_TYPES, TSESLint } from "@typescript-eslint/utils";

import { resolveVariable } from "./resolve-variable.ts";
import {
	type TypeAliasEnvironment,
	doesResolvedTypeMatch,
} from "./type-alias-resolution.ts";

import type { ESTree, SourceCode, Variable } from "../types.ts";

export const upperCaseName = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/u;
export const pascalCaseName = /^[A-Z][A-Za-z0-9]*$/u;
const domainObjects = new WeakMap<ESTree.ObjectExpression, boolean>();

interface Initializer {
	readonly expression: ESTree.Expression;
	readonly hasConstAssertion: boolean;
}

interface ValueUnionQueries {
	readonly keys: ESTree.Identifier;
	readonly object: ESTree.Identifier;
}

export function isStringLiteral(node: ESTree.Node | null | undefined): node is ESTree.StringLiteral {
	return node?.type === AST_NODE_TYPES.Literal && (node.raw.startsWith('"') || node.raw.startsWith("'"));
}

export function isLiteralStringUnion(node: ESTree.TypeNode): boolean {
	const pending = [node];

	while (pending.length > 0) {
		const current = pending.pop();

		if (current?.type === AST_NODE_TYPES.TSUnionType) {
			pending.push(...current.types);
		} else if (current?.type !== AST_NODE_TYPES.TSLiteralType || !isStringLiteral(current.literal)) {
			return false;
		}
	}

	return true;
}

export function isStringDomainUnion(node: ESTree.TSUnionType): boolean {
	const pending: ESTree.TypeNode[] = [node];
	let stringCount = 0;

	while (pending.length > 0) {
		const current = pending.pop();

		if (current?.type === AST_NODE_TYPES.TSUnionType) {
			pending.push(...current.types);
		} else if (current?.type === AST_NODE_TYPES.TSLiteralType && isStringLiteral(current.literal)) {
			stringCount += 1;
		} else if (current?.type !== AST_NODE_TYPES.TSUndefinedKeyword) {
			return false;
		}
	}

	return stringCount > 1;
}

export function isStringTupleType(node: ESTree.TypeNode, environment: TypeAliasEnvironment): boolean {
	return doesResolvedTypeMatch(node, environment, (resolved, matches, matchChildWith) => {
		return resolved.type === AST_NODE_TYPES.TSTypeOperator && resolved.operator === "readonly"
			? resolved.typeAnnotation !== undefined && matches(resolved.typeAnnotation)
			: resolved.type === AST_NODE_TYPES.TSTupleType && resolved.elementTypes.length > 0 &&
				resolved.elementTypes.every((element) => {
					return matchChildWith(
						element.type === AST_NODE_TYPES.TSNamedTupleMember ? element.elementType : element,
						(type) => isLiteralStringUnion(type),
					);
				});
	});
}

export function objectNameForType(name: string): string {
	return name
		.replaceAll(/(?<acronym>[A-Z]+)(?<word>[A-Z][a-z])/gu, "$<acronym>_$<word>")
		.replaceAll(/(?<prefix>[a-z0-9])(?<capital>[A-Z])/gu, "$<prefix>_$<capital>")
		.toUpperCase();
}

export function localDeclarator(variable: Variable | null): ESTree.VariableDeclarator | undefined {
	if (variable?.defs.length !== 1) { return undefined; }

	const [definition] = variable.defs;

	return definition?.type === TSESLint.Scope.DefinitionType.Variable &&
		definition.node.id.type === AST_NODE_TYPES.Identifier ? definition.node : undefined;
}

export function initializer(expression: ESTree.Expression): Initializer {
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
	const { parent } = node;

	if (parent === undefined) { return node; }

	return parent.type === AST_NODE_TYPES.ExportNamedDeclaration ||
		parent.type === AST_NODE_TYPES.ExportDefaultDeclaration ? parent.parent : parent;
}

export function queriedIdentifier(node: ESTree.TypeNode): ESTree.Identifier | undefined {
	return node.type === AST_NODE_TYPES.TSTypeQuery && node.exprName.type === AST_NODE_TYPES.Identifier
		? node.exprName : undefined;
}

export function valueUnionQueries(node: ESTree.TSIndexedAccessType): ValueUnionQueries | undefined {
	const object = queriedIdentifier(node.objectType);

	if (object === undefined || node.indexType.type !== AST_NODE_TYPES.TSTypeOperator ||
		node.indexType.operator !== "keyof" || node.indexType.typeAnnotation === undefined) {
		return undefined;
	}

	const keys = queriedIdentifier(node.indexType.typeAnnotation);

	return keys === undefined ? undefined : { keys, object };
}

export function domainMemberValue(member: ESTree.ObjectLiteralElement): string | undefined {
	return member.type === AST_NODE_TYPES.Property && !member.computed && !member.method && !member.shorthand &&
		member.kind === "init" && member.key.type === AST_NODE_TYPES.Identifier && upperCaseName.test(member.key.name) &&
		isStringLiteral(member.value) && member.value.value.length > 0 ? member.value.value : undefined;
}

function hasCanonicalMembers(object: ESTree.ObjectExpression): boolean {
	const values = new Set<string>();

	return object.properties.length > 0 && object.properties.every((member) => {
		const value = domainMemberValue(member);

		if (value === undefined || values.has(value)) { return false; }

		values.add(value);

		return true;
	});
}

function hasCompanionType(sourceCode: SourceCode, declaration: ESTree.VariableDeclarator): boolean {
	if (declaration.id.type !== AST_NODE_TYPES.Identifier) { return false; }

	const variable = resolveVariable(sourceCode, declaration.id);
	const objectName = declaration.id.name;

	return variable?.references.some((reference) => {
		const query = reference.identifier.parent;

		if (query.type !== AST_NODE_TYPES.TSTypeQuery || query.parent.type !== AST_NODE_TYPES.TSIndexedAccessType ||
			query.parent.objectType !== query || query.parent.parent.type !== AST_NODE_TYPES.TSTypeAliasDeclaration) { return false; }

		const alias = query.parent.parent;
		const queries = valueUnionQueries(query.parent);

		return declarationContainer(alias).type === AST_NODE_TYPES.Program && pascalCaseName.test(alias.id.name) &&
			objectNameForType(alias.id.name) === objectName && queries !== undefined &&
			resolveVariable(sourceCode, queries.object) === variable && resolveVariable(sourceCode, queries.keys) === variable;
	}) === true;
}

function isCanonicalDomainObject(sourceCode: SourceCode, object: ESTree.ObjectExpression): boolean {
	let expression: ESTree.Expression = object;

	while (
		expression.parent.type === AST_NODE_TYPES.TSAsExpression ||
		expression.parent.type === AST_NODE_TYPES.TSTypeAssertion ||
		expression.parent.type === AST_NODE_TYPES.TSSatisfiesExpression
	) {
		expression = expression.parent;
	}

	const declaration = expression.parent;

	return declaration.type === AST_NODE_TYPES.VariableDeclarator && declaration.id.type === AST_NODE_TYPES.Identifier &&
		declaration.init === expression && declaration.parent.kind === "const" &&
		declarationContainer(declaration.parent).type === AST_NODE_TYPES.Program &&
		upperCaseName.test(declaration.id.name) && initializer(expression).hasConstAssertion &&
		hasCanonicalMembers(object) && hasCompanionType(sourceCode, declaration);
}

export function isCanonicalDomainProperty(sourceCode: SourceCode, property: ESTree.Property): boolean {
	if (property.parent.type !== AST_NODE_TYPES.ObjectExpression) { return false; }

	const object = property.parent;
	const cached = domainObjects.get(object);

	if (cached !== undefined) { return cached; }

	const isCanonical = isCanonicalDomainObject(sourceCode, object);

	domainObjects.set(object, isCanonical);

	return isCanonical;
}

function immutableAlias(declaration: ESTree.VariableDeclarator): ESTree.Identifier | undefined {
	if (declaration.id.type === AST_NODE_TYPES.Identifier && declaration.id.typeAnnotation !== undefined) { return undefined; }

	let value = declaration.init;

	while (value?.type === AST_NODE_TYPES.TSSatisfiesExpression) { value = value.expression; }

	return declaration.parent.kind === "const" && value?.type === AST_NODE_TYPES.Identifier ? value : undefined;
}

function resolvedDeclarator(sourceCode: SourceCode, identifier: ESTree.Identifier): ESTree.VariableDeclarator | undefined {
	const seen = new Set<ESTree.VariableDeclarator>();
	let declaration = localDeclarator(resolveVariable(sourceCode, identifier));

	while (declaration !== undefined && !seen.has(declaration)) {
		seen.add(declaration);

		const alias = immutableAlias(declaration);

		if (alias === undefined) { return declaration; }

		declaration = localDeclarator(resolveVariable(sourceCode, alias));
	}

	return undefined;
}

export function stringDomainObject(declaration: ESTree.VariableDeclarator, sourceCode: SourceCode): ESTree.ObjectExpression | undefined {
	const expression = declaration.init === null ? undefined : initializer(declaration.init).expression;
	const alias = immutableAlias(declaration);
	const resolved = alias === undefined ? undefined : resolvedDeclarator(sourceCode, alias);
	const value = resolved?.init === null || resolved?.init === undefined ? expression : initializer(resolved.init).expression;

	return value?.type === AST_NODE_TYPES.ObjectExpression ? value : undefined;
}

export function isStringTupleValue(identifier: ESTree.Identifier, sourceCode: SourceCode, environment: TypeAliasEnvironment): boolean {
	const declaration = resolvedDeclarator(sourceCode, identifier);

	if (declaration === undefined) { return false; }

	if (declaration.id.type === AST_NODE_TYPES.Identifier && declaration.id.typeAnnotation !== undefined) {
		return isStringTupleType(declaration.id.typeAnnotation.typeAnnotation, environment);
	}

	const value = declaration.init === null ? undefined : initializer(declaration.init);

	return value?.hasConstAssertion === true && value.expression.type === AST_NODE_TYPES.ArrayExpression &&
		value.expression.elements.length > 0 && value.expression.elements.every((element) => isStringLiteral(element));
}
