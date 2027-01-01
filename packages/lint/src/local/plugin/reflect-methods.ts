import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { resolveVariable } from "./resolve-variable.ts";

import type { TSESLint, TSESTree } from "@typescript-eslint/utils";

function isGlobalReflect(sourceCode: TSESLint.SourceCode, expression: TSESTree.Expression): boolean {
  if (expression.type !== AST_NODE_TYPES.Identifier || expression.name !== "Reflect") {
    return false;
  }

  const variable = resolveVariable(sourceCode, expression);

  return variable === null || variable.defs.length === 0;
}

function isGlobalReflectMethodCall(
  sourceCode: TSESLint.SourceCode,
  callee: TSESTree.Expression,
  methodName: string,
): boolean {
  if (callee.type !== AST_NODE_TYPES.MemberExpression || !isGlobalReflect(sourceCode, callee.object)) {
    return false;
  }

  const { property } = callee;

  return callee.computed
    ? property.type === AST_NODE_TYPES.Literal && property.value === methodName
    : property.type === AST_NODE_TYPES.Identifier && property.name === methodName;
}

/**
 * Ban Reflect.apply, which bypasses ordinary typed function calls.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-reflect-apply.ts
 */
export const noReflectApplyRule: TSESLint.RuleModule<string> = {
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.type === AST_NODE_TYPES.Super) {
          return;
        }

        if (isGlobalReflectMethodCall(context.sourceCode, node.callee, "apply")) {
          context.report({ messageId: "reflectApply", node });
        }
      },
    };
  },
  meta: {
    docs: {
      description:
        "Disallow Reflect.apply; call typed functions directly or model dynamic dispatch behind an interface.",
    },
    messages: {
      reflectApply:
        "Replace `Reflect.apply` with a typed function call. Model dynamic dispatch behind a named interface.",
    },
    schema: [],
    type: "problem",
  },
};

/**
 * Ban Reflect.get, which bypasses ordinary property access and useful type evidence.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-reflect-get.ts
 */
export const noReflectGetRule: TSESLint.RuleModule<string> = {
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.type === AST_NODE_TYPES.Super) {
          return;
        }

        if (isGlobalReflectMethodCall(context.sourceCode, node.callee, "get")) {
          context.report({ messageId: "reflectGet", node });
        }
      },
    };
  },
  meta: {
    docs: {
      description: "Disallow Reflect.get; use typed property access or parse dynamic input into a domain type.",
    },
    messages: {
      reflectGet:
        "Replace `Reflect.get` with typed property access. Parse dynamic input into a named domain type before reading it.",
    },
    schema: [],
    type: "problem",
  },
};
