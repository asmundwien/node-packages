/**
 * Ban the broad object type on function inputs, including resolved aliases.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-object-parameters.ts
 */
import { ESLintUtils } from "@typescript-eslint/utils";
import { isIntrinsicErrorType, isIntrinsicNonPrimitiveType } from "ts-api-utils";
import { isIdentifier } from "typescript";

import { createRule } from "../shared/create-rule.ts";

import type { TSESTree } from "@typescript-eslint/utils";

export const noObjectParametersRule = createRule({
  create(context) {
    type ParameterOwner =
      | TSESTree.ArrowFunctionExpression
      | TSESTree.FunctionLike
      | TSESTree.TSCallSignatureDeclaration
      | TSESTree.TSConstructSignatureDeclaration
      | TSESTree.TSConstructorType
      | TSESTree.TSFunctionType
      | TSESTree.TSMethodSignature;

    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function checkParameters(node: ParameterOwner): void {
      const owner = services.esTreeNodeToTSNodeMap.get(node);

      for (const parameter of owner.parameters) {
        const annotation = parameter.type;

        if (annotation === undefined) {
          continue;
        }

        const type = checker.getTypeFromTypeNode(annotation);

        if (
          isIntrinsicErrorType(type) ||
          !(type.isUnion()
            ? type.types.some((member) => isIntrinsicNonPrimitiveType(member))
            : isIntrinsicNonPrimitiveType(type))
        ) {
          continue;
        }

        context.report({
          data: { parameter: isIdentifier(parameter.name) ? parameter.name.text : parameter.name.getText() },
          messageId: "objectParameter",
          node: services.tsNodeToESTreeNodeMap.get(annotation),
        });
      }
    }

    return {
      "ArrowFunctionExpression, FunctionDeclaration, FunctionExpression, TSCallSignatureDeclaration, TSConstructSignatureDeclaration, TSConstructorType, TSDeclareFunction, TSEmptyBodyFunctionExpression, TSFunctionType, TSMethodSignature":
        checkParameters,
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: "Disallow broad object function parameters, including resolved aliases and union members.",
      requiresTypeChecking: true,
    },
    messages: {
      objectParameter:
        "Parameter `{{parameter}}` uses the broad `object` type. Accept a named owner type; parse external input at its boundary before calling this function.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-object-parameters",
});
