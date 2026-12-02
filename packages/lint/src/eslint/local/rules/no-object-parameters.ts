/** Ban the broad object type on function inputs, including resolved aliases.
Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-object-parameters.ts
*/
import { ESLintUtils } from '@typescript-eslint/utils';
import { isIntrinsicErrorType, isIntrinsicNonPrimitiveType } from 'ts-api-utils';

import { createRule } from '../shared/create-rule.ts';
import {
  functionParameterBindingName,
  functionParameterTypeAnnotation,
} from '../shared/function-parameters.ts';

import type { TSESTree } from '@typescript-eslint/utils';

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

    function checkParameters(node: ParameterOwner): void {
      for (const parameter of node.params) {
        const annotation = functionParameterTypeAnnotation(parameter);

        if (annotation === null || annotation === undefined) {
          continue;
        }

        const type = services.getTypeAtLocation(annotation.typeAnnotation);

        if (isIntrinsicErrorType(type) || !(type.isUnion()
          ? type.types.some((member) => isIntrinsicNonPrimitiveType(member))
          : isIntrinsicNonPrimitiveType(type))) {
          continue;
        }

        context.report({
          data: { parameter: functionParameterBindingName(parameter, context.sourceCode) },
          messageId: 'objectParameter',
          node: annotation.typeAnnotation,
        });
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
      description: 'Disallow broad object function parameters, including resolved aliases and union members.',
      requiresTypeChecking: true,
    },
    messages: {
      objectParameter:
        'Parameter `{{parameter}}` uses the broad `object` type. Accept a named owner type; parse external input at its boundary before calling this function.',
    },
    schema: [],
    type: 'problem',
  },
  name: 'no-object-parameters',
});

