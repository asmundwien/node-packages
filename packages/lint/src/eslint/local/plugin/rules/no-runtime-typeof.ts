/**
 * Disallow runtime typeof checks except undefined comparisons and explicitly enabled type-predicate bodies.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-runtime-typeof.ts
 */
import { AST_NODE_TYPES, ASTUtils } from "@typescript-eslint/utils";

import type { ESTree } from "../types.ts";
import type { TSESLint } from "@typescript-eslint/utils";

/**
 * Return whether a typeof result is compared with the literal string "undefined".
 * @param node - Unary expression whose comparison is inspected.
 * @returns Whether the parent compares this expression with the string "undefined" using an equality operator.
 */
function isExistenceProbe(node: ESTree.UnaryExpression): boolean {
  const { parent } = node;

  if (parent.type !== AST_NODE_TYPES.BinaryExpression || !["===", "!==", "==", "!="].includes(parent.operator)) {
    return false;
  }

  const other = parent.left === node ? parent.right : parent.left;

  return other.type === AST_NODE_TYPES.Literal && other.value === "undefined";
}

function isInsideTypeGuard(node: ESTree.Node): boolean {
  if (node.type === AST_NODE_TYPES.Program) {
    return false;
  }

  let current = node.parent;

  while (current.type !== AST_NODE_TYPES.Program) {
    if (ASTUtils.isFunction(current)) {
      return current.returnType?.typeAnnotation.type === AST_NODE_TYPES.TSTypePredicate;
    }

    current = current.parent;
  }

  return false;
}

export const noRuntimeTypeofRule: TSESLint.RuleModule<string, [{ readonly allowInTypeGuards?: boolean }]> = {
  create(context) {
    const isTypeGuardAllowed = context.options[0].allowInTypeGuards === true;

    return {
      UnaryExpression(node) {
        if (
          node.operator === "typeof" &&
          !isExistenceProbe(node) &&
          (!isTypeGuardAllowed || !isInsideTypeGuard(node))
        ) {
          context.report({ messageId: "runtimeTypeof", node });
        }
      },
    };
  },
  meta: {
    defaultOptions: [{ allowInTypeGuards: false }],
    docs: {
      description:
        "Disallow runtime typeof checks; external values must be decoded into meaningful types at their I/O boundary.",
    },
    messages: {
      runtimeTypeof:
        "A `typeof` check narrows a representation without establishing its contract. Parse input at its I/O boundary, then branch on the domain value.",
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          allowInTypeGuards: { type: "boolean" },
        },
        type: "object",
      },
    ],
    type: "problem",
  },
};
