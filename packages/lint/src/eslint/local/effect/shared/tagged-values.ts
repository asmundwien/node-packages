import { AST_NODE_TYPES, TSESLint } from "@typescript-eslint/utils";

import { resolveVariable } from "../../shared/resolve-variable.ts";

import type { ESTree, SourceCode } from "../../types.ts";

export function isStringLiteral(
	node: ESTree.Node | null | undefined,
): node is ESTree.StringLiteral {
	return node?.type === AST_NODE_TYPES.Literal && typeof node.value === "string";
}

export function propertyName(property: ESTree.Property): string | undefined {
	if (!property.computed && property.key.type === AST_NODE_TYPES.Identifier) {
		return property.key.name;
	}

	if (isStringLiteral(property.key)) {
		return property.key.value;
	}

	return undefined;
}

function isEffectMatchImport(
	sourceCode: SourceCode,
	identifier: ESTree.Identifier,
): boolean {
	const variable = resolveVariable(sourceCode, identifier);

	if (variable === null) {return false;}

	return variable.defs.some((definition) => {
		if (
			definition.type !== TSESLint.Scope.DefinitionType.ImportBinding ||
			definition.parent.type !== AST_NODE_TYPES.ImportDeclaration ||
			definition.parent.importKind === "type"
		) {
			return false;
		}

		const { node, parent } = definition;

		if (node.type === AST_NODE_TYPES.ImportNamespaceSpecifier) {
			return parent.source.value === "effect/Match";
		}

		if (node.type !== AST_NODE_TYPES.ImportSpecifier || node.importKind === "type") {
			return false;
		}

		const importedName = node.imported.type === AST_NODE_TYPES.Identifier
			? node.imported.name
			: node.imported.value;

		return parent.source.value === "effect" && importedName === "Match";
	});
}

export function isMatchPatternObject(
	sourceCode: SourceCode,
	node: ESTree.ObjectExpression,
): boolean {
	const { parent: call } = node;

	if (call.type !== AST_NODE_TYPES.CallExpression || !call.arguments.includes(node)) {
		return false;
	}

	const { callee } = call;

	return (
		callee.type === AST_NODE_TYPES.MemberExpression &&
		callee.object.type === AST_NODE_TYPES.Identifier &&
		!callee.computed &&
		callee.property.type === AST_NODE_TYPES.Identifier &&
		(callee.property.name === "when" || callee.property.name === "not") &&
		isEffectMatchImport(sourceCode, callee.object)
	);
}
