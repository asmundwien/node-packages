/** Disallow unknown inputs except parameters named cause and explicit type-predicate subjects.
Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-unknown-parameters.ts
*/
import { isTypeUnknownType } from '@typescript-eslint/type-utils';
import { AST_NODE_TYPES, ESLintUtils } from '@typescript-eslint/utils';
import { isIntrinsicErrorType } from 'ts-api-utils';

import { createRule } from '../shared/create-rule.ts';
import {
  functionParameterBindingName,
  functionParameterTypeAnnotation,
} from '../shared/function-parameters.ts';

import type { ParserServicesWithTypeInformation, TSESTree } from '@typescript-eslint/utils';
import type { Declaration } from 'typescript';

type ParameterOwner =
  | TSESTree.ArrowFunctionExpression
  | TSESTree.FunctionLike
  | TSESTree.TSCallSignatureDeclaration
  | TSESTree.TSConstructSignatureDeclaration
  | TSESTree.TSConstructorType
  | TSESTree.TSFunctionType
  | TSESTree.TSMethodSignature;

function explicitPredicateParameter(
  node: ParameterOwner,
  services: ParserServicesWithTypeInformation,
): Declaration | undefined {
  const annotation = node.returnType?.typeAnnotation;

  if (annotation?.type !== AST_NODE_TYPES.TSTypePredicate || annotation.parameterName.type !== AST_NODE_TYPES.Identifier) {
    return undefined;
  }

  const checker = services.program.getTypeChecker();
  const signature = checker.getSignatureFromDeclaration(services.esTreeNodeToTSNodeMap.get(node));
  const predicate = signature === undefined ? undefined : checker.getTypePredicateOfSignature(signature);

  return predicate !== undefined && 'parameterIndex' in predicate && predicate.parameterIndex !== undefined
    ? signature?.parameters[predicate.parameterIndex]?.valueDeclaration
    : undefined;
}

export const noUnknownParametersRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);

    function checkParameter(parameter: ParameterOwner['params'][number], predicateParameter: Declaration | undefined): void {
      const annotation = functionParameterTypeAnnotation(parameter);

      if (annotation === null || annotation === undefined) {
        return;
      }

      const type = services.getTypeAtLocation(annotation.typeAnnotation);

      if (isIntrinsicErrorType(type) || !isTypeUnknownType(type)) {
        return;
      }

      const name = functionParameterBindingName(parameter, context.sourceCode);

      if (name === 'cause' || services.esTreeNodeToTSNodeMap.get(annotation.typeAnnotation).parent === predicateParameter) {
        return;
      }

      context.report({
        data: { parameter: name },
        messageId: 'unknownParameter',
        node: annotation.typeAnnotation,
      });
    }

    function checkParameters(node: ParameterOwner): void {
      const predicateParameter = explicitPredicateParameter(node, services);

      for (const parameter of node.params) {
        checkParameter(parameter, predicateParameter);
      }
    }

    return {
      ArrowFunctionExpression: checkParameters,
      FunctionDeclaration: checkParameters,
      FunctionExpression: checkParameters,
      TSCallSignatureDeclaration: checkParameters,
      TSConstructSignatureDeclaration: checkParameters,
      TSConstructorType: checkParameters,
      TSDeclareFunction: checkParameters,
      TSEmptyBodyFunctionExpression: checkParameters,
      TSFunctionType: checkParameters,
      TSMethodSignature: checkParameters,
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: 'Disallow resolved unknown function parameters except `cause` and explicit type-predicate subjects; decode unknown input at its I/O boundary instead.',
      requiresTypeChecking: true,
    },
    messages: {
      unknownParameter:
        'Parameter `{{parameter}}` leaves input unparsed. Accept a named domain type; run the expected schema or parser at the I/O boundary before calling this function.',
    },
    schema: [],
    type: 'problem',
  },
  name: 'no-unknown-parameters',
});

