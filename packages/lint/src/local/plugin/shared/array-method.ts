import { AST_NODE_TYPES, ASTUtils } from "@typescript-eslint/utils";
import { intersectionConstituents, unionConstituents } from "ts-api-utils";

import type { ESTree } from "../types.ts";
import type { ParserServicesWithTypeInformation } from "@typescript-eslint/utils";
import type { TypeChecker } from "typescript";

/**
 * Unwrap syntax-only wrappers when inspecting array methods and accumulator references.
 * @param node - Expression to inspect beneath optional chaining and TypeScript wrappers.
 * @returns The first node that is not a supported wrapper.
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
 * Read method names from identifiers or statically constant computed keys.
 * @param node - Potential member access, optionally enclosed in supported wrappers.
 * @returns The static member name and receiver, or null when either the member access or its name cannot be resolved.
 */
export function arrayMethodTarget(node: ESTree.Node): { readonly name: string; readonly object: ESTree.Node } | null {
  const current = unwrapArrayExpression(node);

  if (current.type !== AST_NODE_TYPES.MemberExpression) {
    return null;
  }

  const name = ASTUtils.getPropertyName(current);

  return name === null ? null : { name, object: current.object };
}

export function isKnownArrayExpression(
  services: ParserServicesWithTypeInformation,
  checker: TypeChecker,
  node: ESTree.Node,
): boolean {
  const type = checker.getNonNullableType(services.getTypeAtLocation(node));

  for (const part of unionConstituents(type)) {
    if (
      intersectionConstituents(part).every((member) => !checker.isArrayType(member) && !checker.isTupleType(member))
    ) {
      return false;
    }
  }

  return true;
}
