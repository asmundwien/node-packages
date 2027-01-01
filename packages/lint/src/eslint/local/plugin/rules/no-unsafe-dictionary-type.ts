/**
 * Reject open dictionaries whose direct values have no concrete contract.
 * Adopted from https://github.com/dmmulroy/anti-slop/blob/13909c9e07590f5a85d93c62712259fe14a883f7/src/rules/no-unsafe-dictionary-type.ts
 */
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import ts from "typescript";

import { classifyUnsafeDictionary } from "../shared/classify-unsafe-dictionary.ts";
import { createRule } from "../shared/create-rule.ts";

import type { ParserServicesWithTypeInformation, TSESTree } from "@typescript-eslint/utils";

type DictionaryNode =
  | TSESTree.ClassDeclaration
  | TSESTree.ClassExpression
  | TSESTree.TSInterfaceDeclaration
  | TSESTree.TSIntersectionType
  | TSESTree.TSMappedType
  | TSESTree.TSTypeLiteral
  | TSESTree.TSTypeReference;

function isDictionaryNode(node: TSESTree.Node): node is DictionaryNode {
  return (
    node.type === AST_NODE_TYPES.ClassDeclaration ||
    node.type === AST_NODE_TYPES.ClassExpression ||
    node.type === AST_NODE_TYPES.TSInterfaceDeclaration ||
    node.type === AST_NODE_TYPES.TSIntersectionType ||
    node.type === AST_NODE_TYPES.TSMappedType ||
    node.type === AST_NODE_TYPES.TSTypeLiteral ||
    node.type === AST_NODE_TYPES.TSTypeReference
  );
}

function isConstraint(node: TSESTree.Node): boolean {
  let child = node;
  let { parent } = child;

  while (parent !== undefined && parent.type !== AST_NODE_TYPES.Program) {
    if (parent.type === AST_NODE_TYPES.TSTypeParameter && parent.constraint === child) {
      return true;
    }

    child = parent;
    ({ parent } = child);
  }

  return false;
}

function getContractType(
  node: DictionaryNode,
  services: ParserServicesWithTypeInformation,
  checker: ts.TypeChecker,
): ts.Type {
  const type = services.getTypeAtLocation(node.type === AST_NODE_TYPES.TSInterfaceDeclaration ? node.id : node);

  return node.type === AST_NODE_TYPES.ClassDeclaration || node.type === AST_NODE_TYPES.ClassExpression
    ? checker.getDeclaredTypeOfSymbol(type.symbol)
    : type;
}

function hasUnsafeAncestor(
  node: DictionaryNode,
  services: ParserServicesWithTypeInformation,
  checker: ts.TypeChecker,
): boolean {
  let { parent } = node;

  while (parent.type !== AST_NODE_TYPES.Program) {
    if (
      isDictionaryNode(parent) &&
      classifyUnsafeDictionary(getContractType(parent, services, checker), checker) !== null
    ) {
      return true;
    }

    ({ parent } = parent);
  }

  return false;
}

export const noUnsafeDictionaryTypeRule = createRule({
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();

    function isReportedDeclaration(node: TSESTree.TSTypeReference): boolean {
      const symbol = services.getSymbolAtLocation(node.typeName);

      return (
        symbol?.getDeclarations()?.some((declaration) => {
          return (
            ts.isTypeAliasDeclaration(declaration) &&
            declaration.getSourceFile() === services.esTreeNodeToTSNodeMap.get(node).getSourceFile() &&
            classifyUnsafeDictionary(checker.getTypeFromTypeNode(declaration.type), checker) !== null
          );
        }) ?? false
      );
    }

    function checkContract(node: DictionaryNode) {
      if (isConstraint(node) || (node.type === AST_NODE_TYPES.TSTypeReference && isReportedDeclaration(node))) {
        return;
      }

      const unsafe = classifyUnsafeDictionary(getContractType(node, services, checker), checker);

      if (unsafe !== null && !hasUnsafeAncestor(node, services, checker)) {
        context.report({ data: { value: unsafe }, messageId: "unsafeDictionary", node });
      }
    }

    return {
      ClassDeclaration: checkContract,
      ClassExpression: checkContract,
      TSInterfaceDeclaration: checkContract,
      TSIntersectionType: checkContract,
      TSMappedType: checkContract,
      TSTypeLiteral: checkContract,
      TSTypeReference: checkContract,
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: "Disallow open dictionary values with unknown, any, object, or effectively empty contracts.",
      requiresTypeChecking: true,
    },
    messages: {
      unsafeDictionary:
        "This dictionary's {{value}} value type gives callers no concrete value contract. Use an owner/schema-derived value type; parse external payloads before insertion.",
    },
    schema: [],
    type: "problem",
  },
  name: "no-unsafe-dictionary-type",
});
