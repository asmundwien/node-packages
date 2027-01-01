/**
 * Ban explicit return annotations whose awaited result is unknown.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-unknown-returns.ts
 */
import { isTypeUnknownType } from "@typescript-eslint/type-utils";
import { ESLintUtils } from "@typescript-eslint/utils";
import { isIntrinsicErrorType } from "ts-api-utils";

import { createRule } from "../shared/create-rule.ts";

import type { TSESTree } from "@typescript-eslint/utils";

export const noUnknownReturnsRule = createRule({
  create(context) {
    type FunctionWithReturnType =
      | TSESTree.ArrowFunctionExpression
      | TSESTree.FunctionLike
      | TSESTree.TSCallSignatureDeclaration
      | TSESTree.TSConstructSignatureDeclaration
      | TSESTree.TSConstructorType
      | TSESTree.TSFunctionType
      | TSESTree.TSMethodSignature;

    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function checkReturnType(node: FunctionWithReturnType): void {
      const annotation = node.returnType;

      if (annotation === undefined) {
        return;
      }

      const type = services.getTypeAtLocation(annotation.typeAnnotation);

      if (isIntrinsicErrorType(type) || type.isTypeParameter()) {
        return;
      }

      const awaitedType = checker.getAwaitedType(type);

      if (awaitedType === undefined || isIntrinsicErrorType(awaitedType) || !isTypeUnknownType(awaitedType)) {
        return;
      }

      context.report({ messageId: "unknownReturn", node: annotation.typeAnnotation });
    }

    return {
      ArrowFunctionExpression: checkReturnType,
      FunctionDeclaration: checkReturnType,
      FunctionExpression: checkReturnType,
      TSCallSignatureDeclaration: checkReturnType,
      TSConstructSignatureDeclaration: checkReturnType,
      TSConstructorType: checkReturnType,
      TSDeclareFunction: checkReturnType,
      TSEmptyBodyFunctionExpression: checkReturnType,
      TSFunctionType: checkReturnType,
      TSMethodSignature: checkReturnType,
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: "Disallow explicit return annotations whose resolved or awaited result is unknown.",
      requiresTypeChecking: true,
    },
    messages: {
      unknownReturn:
        "This function exposes `unknown` to its caller. Parse the value at its boundary and return a named domain type.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-unknown-returns",
});
