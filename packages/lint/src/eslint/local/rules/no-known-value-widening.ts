/**
 * Reject explicit broad targets that discard compiler-known value contracts.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-known-value-widening.ts
 */
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";

import { createRule } from "../shared/create-rule.ts";
import { classifyWideningTarget, hasTypeEvidenceLoss } from "../shared/widening-types.ts";

import type { TSESLint, TSESTree } from "@typescript-eslint/utils";

function returnAnnotation(node: TSESTree.ReturnStatement): TSESTree.TypeNode | undefined {
  let current = node.parent;

  while (current.type !== AST_NODE_TYPES.Program) {
    if (
      current.type === AST_NODE_TYPES.ArrowFunctionExpression ||
      current.type === AST_NODE_TYPES.FunctionDeclaration ||
      current.type === AST_NODE_TYPES.FunctionExpression
    ) {
      return current.returnType?.typeAnnotation;
    }

    current = current.parent;
  }

  return undefined;
}

type CheckFlow = (expression: TSESTree.Expression, targetNode: TSESTree.Node | undefined) => void;

function wideningVisitors(checkFlow: CheckFlow) {
  function checkProperty(node: TSESTree.AccessorProperty | TSESTree.PropertyDefinition) {
    if (node.value !== null) {
      checkFlow(node.value, node.typeAnnotation?.typeAnnotation);
    }
  }

  function checkAssertion(node: TSESTree.TSAsExpression | TSESTree.TSTypeAssertion) {
    if (node.parent.type !== AST_NODE_TYPES.TSAsExpression && node.parent.type !== AST_NODE_TYPES.TSTypeAssertion) {
      checkFlow(node.expression, node.typeAnnotation);
    }
  }

  return {
    AccessorProperty: checkProperty,
    ArrowFunctionExpression(node) {
      if (node.body.type !== AST_NODE_TYPES.BlockStatement) {
        checkFlow(node.body, node.returnType?.typeAnnotation);
      }
    },
    AssignmentExpression(node) {
      if (node.operator === "=") {
        checkFlow(node.right, node.left);
      }
    },
    PropertyDefinition: checkProperty,
    ReturnStatement(node) {
      if (node.argument !== null) {
        checkFlow(node.argument, returnAnnotation(node));
      }
    },
    TSAsExpression: checkAssertion,
    TSTypeAssertion: checkAssertion,
    VariableDeclarator(node) {
      if (node.init !== null && node.id.type === AST_NODE_TYPES.Identifier) {
        checkFlow(node.init, node.id.typeAnnotation?.typeAnnotation);
      }
    },
  } satisfies TSESLint.RuleListener;
}

export const noKnownValueWideningRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function checkFlow(expression: TSESTree.Expression, targetNode: TSESTree.Node | undefined) {
      if (targetNode === undefined) {
        return;
      }

      const target = services.getTypeAtLocation(targetNode);
      const kind = classifyWideningTarget(target, checker);

      if (kind === null) {
        return;
      }

      const source = services.getTypeAtLocation(expression);

      if (!hasTypeEvidenceLoss(source, target, checker)) {
        return;
      }

      context.report({ data: { target: kind }, messageId: "widening", node: expression });
    }

    return wideningVisitors(checkFlow);
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: "Disallow explicit broad types that discard known value contracts.",
      requiresTypeChecking: true,
    },
    messages: {
      widening:
        "The explicit {{target}} type discards known type evidence. Keep inference, use `satisfies`, or retain the concrete value contract.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-known-value-widening",
});
