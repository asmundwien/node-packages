/**
 * Disallow unknown inputs except parameters named cause and explicit type-predicate subjects.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-unknown-parameters.ts
 */
import { isTypeUnknownType } from "@typescript-eslint/type-utils";
import { ESLintUtils } from "@typescript-eslint/utils";
import { isIntrinsicErrorType } from "ts-api-utils";
import { isIdentifier, isTypePredicateNode } from "typescript";

import { createRule } from "../shared/create-rule.ts";

import type { TSESTree } from "@typescript-eslint/utils";
import type { Declaration, ParameterDeclaration, SignatureDeclaration, TypeChecker } from "typescript";

function explicitPredicateParameter(node: SignatureDeclaration, checker: TypeChecker): Declaration | undefined {
  const annotation = node.type;

  if (annotation === undefined || !isTypePredicateNode(annotation) || !isIdentifier(annotation.parameterName)) {
    return undefined;
  }

  const signature = checker.getSignatureFromDeclaration(node);
  const predicate = signature === undefined ? undefined : checker.getTypePredicateOfSignature(signature);

  return predicate !== undefined && "parameterIndex" in predicate && predicate.parameterIndex !== undefined
    ? signature?.parameters[predicate.parameterIndex]?.valueDeclaration
    : undefined;
}

export const noUnknownParametersRule = createRule({
  create(context) {
    type ParameterOwner = Extract<TSESTree.Node, { params: TSESTree.Parameter[] }>;

    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function checkParameter(parameter: ParameterDeclaration, predicateParameter: Declaration | undefined): void {
      const annotation = parameter.type;

      if (annotation === undefined) {
        return;
      }

      const type = checker.getTypeFromTypeNode(annotation);

      if (isIntrinsicErrorType(type) || !isTypeUnknownType(type)) {
        return;
      }

      const name = isIdentifier(parameter.name) ? parameter.name.text : parameter.name.getText();

      if (name === "cause" || parameter === predicateParameter) {
        return;
      }

      context.report({
        data: { parameter: name },
        messageId: "unknownParameter",
        node: services.tsNodeToESTreeNodeMap.get(annotation),
      });
    }

    function checkParameters(node: ParameterOwner): void {
      const owner = services.esTreeNodeToTSNodeMap.get(node);
      const predicateParameter = explicitPredicateParameter(owner, checker);

      for (const parameter of owner.parameters) {
        checkParameter(parameter, predicateParameter);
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
      description:
        "Disallow resolved unknown function parameters except `cause` and explicit type-predicate subjects; decode unknown input at its I/O boundary instead.",
      requiresTypeChecking: true,
    },
    messages: {
      unknownParameter:
        "Parameter `{{parameter}}` leaves input unparsed. Accept a named domain type; run the expected schema or parser at the I/O boundary before calling this function.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-unknown-parameters",
});
