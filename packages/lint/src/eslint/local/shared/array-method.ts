import { AST_NODE_TYPES, TSESLint } from "@typescript-eslint/utils";

import { resolveVariable } from "./resolve-variable.ts";
import { createTypeAliasEnvironment, hasVisibleTypeBinding } from "./type-alias-resolution.ts";

import type { ESTree, SourceCode, Variable } from "../types.ts";

/**
Unwrap syntax-only wrappers when inspecting array methods and accumulator references.
*/
export function unwrapArrayExpression(node: ESTree.Node): ESTree.Node {
  let current = node;

  while (
    current.type === AST_NODE_TYPES.ChainExpression ||
    current.type === AST_NODE_TYPES.TSAsExpression ||
    current.type === AST_NODE_TYPES.TSTypeAssertion ||
    current.type === AST_NODE_TYPES.TSNonNullExpression ||
    current.type === AST_NODE_TYPES.TSSatisfiesExpression
  ) {
    current = current.expression;
  }

  return current;
}

/**
Resolve a local binding by scope, not by identifier spelling.
*/
export function resolveArrayBinding(sourceCode: SourceCode, node: ESTree.Node): Variable | null {
  const current = unwrapArrayExpression(node);

  return current.type === AST_NODE_TYPES.Identifier ? resolveVariable(sourceCode, current) : null;
}

function isStringLiteral(node: ESTree.Node): node is ESTree.StringLiteral {
  return node.type === AST_NODE_TYPES.Literal && typeof node.value === "string";
}

/**
Read static method names, including computed string literals, without evaluating expressions.
*/
export function arrayMethodTarget(
  node: ESTree.Node,
): { readonly name: string; readonly object: ESTree.Node } | null {
  const current = unwrapArrayExpression(node);

  if (current.type !== AST_NODE_TYPES.MemberExpression) {return null;}

  const {property} = current;

  if (!current.computed && property.type === AST_NODE_TYPES.Identifier) {
    return { name: property.name, object: current.object };
  }

  if (current.computed && isStringLiteral(property)) {
    return { name: property.value, object: current.object };
  }

  return null;
}

function isArrayAnnotation(sourceCode: SourceCode, type: ESTree.TypeNode): boolean {
  let current = type;

  while (current.type === AST_NODE_TYPES.TSTypeOperator && current.operator === "readonly" && current.typeAnnotation !== undefined) {
    current = current.typeAnnotation;
  }

  return current.type === AST_NODE_TYPES.TSArrayType || current.type === AST_NODE_TYPES.TSTupleType || (
    current.type === AST_NODE_TYPES.TSTypeReference && current.typeName.type === AST_NODE_TYPES.Identifier &&
    (current.typeName.name === "Array" || current.typeName.name === "ReadonlyArray") &&
    !hasVisibleTypeBinding(
      current.typeName.name,
      current,
      createTypeAliasEnvironment(sourceCode.ast, sourceCode.visitorKeys),
    )
  );
}

/**
Recognize local array evidence; unknown receivers and iterator pipelines are deliberately excluded.
*/
export function isKnownArrayExpression(
  sourceCode: SourceCode,
  node: ESTree.Node,
  visited = new Set<Variable>(),
): boolean {
  let current = unwrapArrayExpression(node);

  for (;;) {
    if (current.type === AST_NODE_TYPES.ArrayExpression) {return true;}

    if (current.type === AST_NODE_TYPES.CallExpression) {
      const method = arrayMethodTarget(current.callee);

      if (method === null || !["map", "filter", "flatMap", "slice", "concat", "toSorted", "toReversed", "toSpliced", "with"].includes(method.name)) {return false;}

      current = unwrapArrayExpression(method.object);
      continue;
    }

    if (current.type !== AST_NODE_TYPES.Identifier) {return false;}

    const variable = resolveVariable(sourceCode, current);

    if (variable === null || visited.has(variable)) {return false;}

    visited.add(variable);

    if (variable.references.some(reference => reference.isWrite() && reference.init !== true)) {return false;}

    const annotation = variable.identifiers.find(identifier => identifier.typeAnnotation !== undefined)?.typeAnnotation;

    if (annotation !== undefined) {return isArrayAnnotation(sourceCode, annotation.typeAnnotation);}

    const definition = variable.defs.find((candidate) => {
      return candidate.type === TSESLint.Scope.DefinitionType.Variable &&
      candidate.node.id.type === AST_NODE_TYPES.Identifier && candidate.node.init !== null &&
      candidate.parent.kind === "const";
    },
    );

    if (definition?.type !== TSESLint.Scope.DefinitionType.Variable || definition.node.init === null) {return false;}

    current = unwrapArrayExpression(definition.node.init);
  }
}


