/**
 * Reject const bindings that discard a concrete type and later assert a narrower contract.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-widen-then-assert.ts
 */
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import { isNodeFlagSet } from "ts-api-utils";
import ts from "typescript";

import { createRule } from "../shared/create-rule.ts";
import { classifyWideningTarget, hasTypeEvidenceLoss } from "../shared/widening-types.ts";

import type { TSESTree } from "@typescript-eslint/utils";

function originalExpression(expression: ts.Expression, checker: ts.TypeChecker): ts.Expression {
  let current = expression;

  while (
    ts.isParenthesizedExpression(current) ||
    ((ts.isAsExpression(current) || ts.isTypeAssertionExpression(current)) &&
      classifyWideningTarget(checker.getTypeFromTypeNode(current.type), checker) !== null)
  ) {
    current = current.expression;
  }

  return current;
}

function widenedType(symbol: ts.Symbol | undefined, checker: ts.TypeChecker): ts.Type | undefined {
  const declaration = symbol?.getDeclarations()?.find((node) => ts.isVariableDeclaration(node));

  if (
    declaration?.initializer === undefined ||
    !ts.isIdentifier(declaration.name) ||
    !ts.isVariableDeclarationList(declaration.parent) ||
    !isNodeFlagSet(declaration.parent, ts.NodeFlags.Const)
  ) {
    return undefined;
  }

  const broad =
    declaration.type === undefined
      ? checker.getTypeAtLocation(declaration.name)
      : checker.getTypeFromTypeNode(declaration.type);

  const original = originalExpression(declaration.initializer, checker);

  if (ts.isIdentifier(original) && checker.getSymbolAtLocation(original) === symbol) {
    return undefined;
  }

  const source = checker.getTypeAtLocation(original);

  return classifyWideningTarget(broad, checker) !== null && hasTypeEvidenceLoss(source, broad, checker)
    ? broad
    : undefined;
}

export const noWidenThenAssertRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function checkAssertion(node: TSESTree.TSAsExpression | TSESTree.TSTypeAssertion) {
      if (node.expression.type !== AST_NODE_TYPES.Identifier) {
        return;
      }

      const broad = widenedType(services.getSymbolAtLocation(node.expression), checker);

      if (broad === undefined) {
        return;
      }

      const asserted = services.getTypeAtLocation(node.typeAnnotation);

      if (!hasTypeEvidenceLoss(asserted, broad, checker)) {
        return;
      }

      context.report({ data: { name: node.expression.name }, messageId: "widenThenAssert", node });
    }

    return { TSAsExpression: checkAssertion, TSTypeAssertion: checkAssertion };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: "Disallow widening a known const binding before asserting a narrower contract.",
      requiresTypeChecking: true,
    },
    messages: {
      widenThenAssert:
        'Binding "{{name}}" discards type evidence and later supplies a narrower contract with an assertion. Keep the precise type from initialization through use; parse boundary input once.',
    },
    schema: [],
    type: "problem",
  },
  name: "no-widen-then-assert",
});
