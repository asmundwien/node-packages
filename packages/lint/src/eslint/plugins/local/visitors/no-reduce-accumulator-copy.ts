/** Reject copies of growing reducer accumulators, including array and object spreads.
Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-reduce-accumulator-copy.ts
*/
import { isSymbolFromDefaultLibrary } from '@typescript-eslint/type-utils';
import { AST_NODE_TYPES, ESLintUtils } from '@typescript-eslint/utils';
import { isNodeFlagSet } from 'ts-api-utils';
import ts from 'typescript';

import { createRule } from '../../shared/create-rule.ts';
import { arrayMethodTarget, isKnownArrayExpression, unwrapArrayExpression } from '../analysis/array-method.ts';

import type { ESTree } from '../../shared/types.ts';
import type { ParserServicesWithTypeInformation } from '@typescript-eslint/utils';

const maximumReduceArguments = 2;

function enclosingReducer(
  services: ParserServicesWithTypeInformation,
  checker: ts.TypeChecker,
  node: ESTree.Node,
): ts.Symbol | undefined {
  if (node.type === AST_NODE_TYPES.Program) {
    return undefined;
  }

  let { parent } = node;

  while (parent.type !== AST_NODE_TYPES.Program) {
    if (parent.type === AST_NODE_TYPES.FunctionDeclaration) {
      return undefined;
    }

    if (parent.type === AST_NODE_TYPES.ArrowFunctionExpression || parent.type === AST_NODE_TYPES.FunctionExpression) {
      const callback = parent;
      let owner = callback.parent;

      while (owner.type !== AST_NODE_TYPES.Program && unwrapArrayExpression(owner) === callback) {
        owner = owner.parent;
      }

      if (owner.type !== AST_NODE_TYPES.CallExpression) {
        return undefined;
      }

      const method = arrayMethodTarget(owner.callee);
      const [firstArgument] = owner.arguments;

      if (
        firstArgument === undefined ||
        method === null ||
        owner.arguments.length > maximumReduceArguments ||
        (method.name !== 'reduce' && method.name !== 'reduceRight') ||
        unwrapArrayExpression(firstArgument) !== callback ||
        !isKnownArrayExpression(services, checker, method.object)
      ) {
        return undefined;
      }

      const [firstParameter] = callback.params;

      const accumulatorParameter =
        firstParameter?.type === AST_NODE_TYPES.AssignmentPattern ? firstParameter.left : firstParameter;

      return accumulatorParameter?.type === AST_NODE_TYPES.Identifier
        ? services.getSymbolAtLocation(accumulatorParameter)
        : undefined;
    }

    ({ parent } = parent);
  }

  return undefined;
}

function constInitializer(symbol: ts.Symbol): ts.Expression | undefined {
  const declaration = symbol.valueDeclaration;

  return declaration !== undefined &&
    ts.isVariableDeclaration(declaration) &&
    ts.isIdentifier(declaration.name) &&
    ts.isVariableDeclarationList(declaration.parent) &&
    isNodeFlagSet(declaration.parent, ts.NodeFlags.Const)
    ? declaration.initializer
    : undefined;
}

function isAccumulatorReference(
  services: ParserServicesWithTypeInformation,
  node: ESTree.Node,
  accumulator: ts.Symbol,
): boolean {
  const visited = new Set<ts.Symbol>();
  let current = node;

  for (;;) {
    const expression = unwrapArrayExpression(current);

    if (expression.type !== AST_NODE_TYPES.Identifier) {
      return false;
    }

    const symbol = services.getSymbolAtLocation(expression);

    if (symbol === undefined || visited.has(symbol)) {
      return false;
    }

    if (symbol === accumulator) {
      return true;
    }

    visited.add(symbol);

    const initializer = constInitializer(symbol);

    if (initializer === undefined) {
      return false;
    }

    current = services.tsNodeToESTreeNodeMap.get(initializer);
  }
}

function isBuiltinConstructor(services: ParserServicesWithTypeInformation, node: ESTree.Node, name: string): boolean {
  const symbol = services.getTypeAtLocation(node).getSymbol();

  return symbol?.getName() === name && isSymbolFromDefaultLibrary(services.program, symbol);
}

export const noReduceAccumulatorCopyRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    return {
      CallExpression(node) {
        const method = arrayMethodTarget(node.callee);

        if (method === null) {
          return;
        }

        const accumulator = enclosingReducer(services, checker, node);

        if (accumulator === undefined) {
          return;
        }

        let isAccumulatorCopy = false;

        if (method.name === 'assign' && isBuiltinConstructor(services, method.object, 'ObjectConstructor')) {
          const [target] = node.arguments;

          if (target !== undefined && unwrapArrayExpression(target).type === AST_NODE_TYPES.ObjectExpression) {
            for (let index = 1; index < node.arguments.length; index += 1) {
              const argument = node.arguments[index];

              if (argument !== undefined && isAccumulatorReference(services, argument, accumulator)) {
                isAccumulatorCopy = true;
                break;
              }
            }
          }
        } else if (method.name === 'from' && isBuiltinConstructor(services, method.object, 'ArrayConstructor')) {
          const [source] = node.arguments;
          isAccumulatorCopy = source !== undefined && isAccumulatorReference(services, source, accumulator);
        } else if (['concat', 'slice', 'toSpliced', 'toSorted', 'toReversed', 'with'].includes(method.name)) {
          isAccumulatorCopy =
            isKnownArrayExpression(services, checker, method.object) &&
            isAccumulatorReference(services, method.object, accumulator);
        }

        if (isAccumulatorCopy) {
          context.report({ messageId: 'accumulatorCopy', node });
        }
      },
      SpreadElement(node) {
        if (
          node.parent.type !== AST_NODE_TYPES.ArrayExpression &&
          node.parent.type !== AST_NODE_TYPES.ObjectExpression
        ) {
          return;
        }

        const accumulator = enclosingReducer(services, checker, node);

        if (accumulator !== undefined && isAccumulatorReference(services, node.argument, accumulator)) {
          context.report({ messageId: 'accumulatorCopy', node });
        }
      },
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description:
        'Disallow copying growing array reducer accumulators with spreads, Object.assign, Array.from, or array copy methods.',
      requiresTypeChecking: true,
    },
    messages: {
      accumulatorCopy:
        'Do not copy the reducer accumulator on every iteration; growing copies can cause quadratic work. Mutate a fresh, locally owned accumulator and return it, or use an iterator pipeline/flatMap.',
    },
    schema: [],
    type: 'problem',
  },
  name: 'no-reduce-accumulator-copy',
});
