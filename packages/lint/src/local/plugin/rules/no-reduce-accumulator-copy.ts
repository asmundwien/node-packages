/**
 * Reject copies of growing reducer accumulators, including array and object spreads.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-reduce-accumulator-copy.ts
 */
import { isSymbolFromDefaultLibrary } from "@typescript-eslint/type-utils";
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import { isNodeFlagSet } from "ts-api-utils";
import ts from "typescript";

import { arrayMethodTarget, isKnownArrayExpression, unwrapArrayExpression } from "../shared/array-method.ts";
import { createRule } from "../shared/create-rule.ts";

import type { ESTree } from "../types.ts";
import type { ParserServicesWithTypeInformation } from "@typescript-eslint/utils";

const maximumReduceArguments = 2;

function reducerAccumulator(
  services: ParserServicesWithTypeInformation,
  checker: ts.TypeChecker,
  callback: ESTree.ArrowFunctionExpression | ESTree.FunctionExpression,
): ts.Symbol | undefined {
  let owner = callback.parent;

  while (owner.type !== AST_NODE_TYPES.Program && unwrapArrayExpression(owner) === callback) {
    owner = owner.parent;
  }

  const method = owner.type === AST_NODE_TYPES.CallExpression ? arrayMethodTarget(owner.callee) : null;

  if (
    method === null ||
    owner.type !== AST_NODE_TYPES.CallExpression ||
    owner.arguments.length > maximumReduceArguments ||
    (method.name !== "reduce" && method.name !== "reduceRight") ||
    owner.arguments[0] === undefined ||
    unwrapArrayExpression(owner.arguments[0]) !== callback ||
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
      return reducerAccumulator(services, checker, parent);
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

function referencedSymbol(services: ParserServicesWithTypeInformation, node: ESTree.Node): ts.Symbol | undefined {
  const expression = unwrapArrayExpression(node);

  return expression.type === AST_NODE_TYPES.Identifier ? services.getSymbolAtLocation(expression) : undefined;
}

function isAccumulatorReference(
  services: ParserServicesWithTypeInformation,
  node: ESTree.Node,
  accumulator: ts.Symbol,
): boolean {
  const visited = new Set<ts.Symbol>();
  let symbol = referencedSymbol(services, node);

  while (symbol !== undefined && !visited.has(symbol)) {
    if (symbol === accumulator) {
      return true;
    }

    visited.add(symbol);

    const initializer = constInitializer(symbol);
    symbol =
      initializer === undefined
        ? undefined
        : referencedSymbol(services, services.tsNodeToESTreeNodeMap.get(initializer));
  }

  return false;
}

function isBuiltinConstructor(services: ParserServicesWithTypeInformation, node: ESTree.Node, name: string): boolean {
  const symbol = services.getTypeAtLocation(node).getSymbol();

  return symbol?.getName() === name && isSymbolFromDefaultLibrary(services.program, symbol);
}

function hasAssignedAccumulatorCopy(
  services: ParserServicesWithTypeInformation,
  node: ESTree.CallExpression,
  accumulator: ts.Symbol,
): boolean {
  const [target] = node.arguments;

  if (target === undefined || unwrapArrayExpression(target).type !== AST_NODE_TYPES.ObjectExpression) {
    return false;
  }

  for (let index = 1; index < node.arguments.length; index += 1) {
    const argument = node.arguments[index];

    if (argument !== undefined && isAccumulatorReference(services, argument, accumulator)) {
      return true;
    }
  }

  return false;
}

function isAccumulatorCopy(
  services: ParserServicesWithTypeInformation,
  checker: ts.TypeChecker,
  node: ESTree.CallExpression,
): boolean {
  const method = arrayMethodTarget(node.callee);
  const accumulator = method === null ? undefined : enclosingReducer(services, checker, node);

  if (method === null || accumulator === undefined) {
    return false;
  }

  switch (method.name) {
    case "assign": {
      return (
        isBuiltinConstructor(services, method.object, "ObjectConstructor") &&
        hasAssignedAccumulatorCopy(services, node, accumulator)
      );
    }

    case "from": {
      const [source] = node.arguments;

      return (
        isBuiltinConstructor(services, method.object, "ArrayConstructor") &&
        source !== undefined &&
        isAccumulatorReference(services, source, accumulator)
      );
    }

    default: {
      return (
        ["concat", "slice", "toSpliced", "toSorted", "toReversed", "with"].includes(method.name) &&
        isKnownArrayExpression(services, checker, method.object) &&
        isAccumulatorReference(services, method.object, accumulator)
      );
    }
  }
}

export const noReduceAccumulatorCopyRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    return {
      CallExpression(node) {
        if (isAccumulatorCopy(services, checker, node)) {
          context.report({ messageId: "accumulatorCopy", node });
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
          context.report({ messageId: "accumulatorCopy", node });
        }
      },
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description:
        "Disallow copying growing array reducer accumulators with spreads, Object.assign, Array.from, or array copy methods.",
      requiresTypeChecking: true,
    },
    messages: {
      accumulatorCopy:
        "Do not copy the reducer accumulator on every iteration; growing copies can cause quadratic work. Mutate a fresh, locally owned accumulator and return it, or use an iterator pipeline/flatMap.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-reduce-accumulator-copy",
});
