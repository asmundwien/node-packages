import { AST_NODE_TYPES } from "@typescript-eslint/utils";
import { unionConstituents } from "ts-api-utils";

import type { ESTree } from "../types.ts";
import type { ParserServicesWithTypeInformation } from "@typescript-eslint/utils";
import type { TypeChecker } from "typescript";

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

export function isKnownArrayExpression(
  services: ParserServicesWithTypeInformation,
  checker: TypeChecker,
  node: ESTree.Node,
): boolean {
  const type = checker.getNonNullableType(services.getTypeAtLocation(node));

  for (const part of unionConstituents(type)) {
    if (!checker.isArrayType(part) && !checker.isTupleType(part)) {return false;}
  }

  return true;
}


