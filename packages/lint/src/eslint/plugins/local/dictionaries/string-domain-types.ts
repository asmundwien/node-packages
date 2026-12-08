import { isSymbolFromDefaultLibrary } from '@typescript-eslint/type-utils';
import { AST_NODE_TYPES } from '@typescript-eslint/utils';
import { isIntrinsicNeverType, isIntrinsicUndefinedType, isSymbolFlagSet } from 'ts-api-utils';
import ts from 'typescript';

import {
  initializer,
  isStringDomainUnion,
  isStringLiteral,
  stringDomainObject,
  upperCaseName,
} from './finite-domains.ts';

import type { ESTree, SourceCode } from '../../shared/types.ts';
import type { ParserServicesWithTypeInformation } from '@typescript-eslint/utils';

function utilityKeyIndex(name: string): number | undefined {
  switch (name) {
    case 'Omit':
    case 'Pick': {
      return 1;
    }

    case 'Record': {
      return 0;
    }

    default: {
      return undefined;
    }
  }
}

export class StringDomainTypes {
  readonly #services: ParserServicesWithTypeInformation;
  readonly #sourceCode: SourceCode;
  readonly #checker: ts.TypeChecker;
  readonly #exports: readonly ts.Symbol[];

  public constructor(services: ParserServicesWithTypeInformation, sourceCode: SourceCode) {
    this.#services = services;
    this.#sourceCode = sourceCode;
    this.#checker = services.program.getTypeChecker();
    const symbol = services.getSymbolAtLocation(sourceCode.ast);
    this.#exports = symbol === undefined ? [] : this.#checker.getExportsOfModule(symbol);
  }

  public symbolAt(node: ESTree.Node): ts.Symbol | undefined {
    return this.#compilerSymbol(this.#services.getSymbolAtLocation(node));
  }

  public isExported(node: ESTree.Node, isValue: boolean): boolean {
    const symbol = this.symbolAt(node);

    return (
      symbol !== undefined &&
      this.#exports.some((exported) => {
        return (
          this.#compilerSymbol(exported) === symbol &&
          (!isValue ||
            exported.declarations?.some((declaration) => {
              return (
                !ts.isExportSpecifier(declaration) || (!declaration.isTypeOnly && !declaration.parent.parent.isTypeOnly)
              );
            }) === true)
        );
      })
    );
  }

  public declarationNode(symbol: ts.Symbol | undefined): ESTree.Node | undefined {
    const declarations = symbol?.getDeclarations();
    const declaration = declarations?.length === 1 ? declarations[0] : undefined;

    return declaration !== undefined && this.#services.tsNodeToESTreeNodeMap.has(declaration)
      ? this.#services.tsNodeToESTreeNodeMap.get(declaration)
      : undefined;
  }

  public isUtilityKeyUnion(node: ESTree.TSUnionType): boolean {
    let current: ESTree.TypeNode = node;

    while (current.parent.type === AST_NODE_TYPES.TSUnionType) {
      current = current.parent;
    }

    const parameters = current.parent;

    if (parameters.type === AST_NODE_TYPES.TSIndexedAccessType) {
      return parameters.indexType === current;
    }

    if (
      parameters.type !== AST_NODE_TYPES.TSTypeParameterInstantiation ||
      parameters.parent.type !== AST_NODE_TYPES.TSTypeReference ||
      parameters.parent.typeName.type !== AST_NODE_TYPES.Identifier
    ) {
      return false;
    }

    const index = utilityKeyIndex(parameters.parent.typeName.name);

    return (
      index !== undefined &&
      parameters.params[index] === current &&
      isSymbolFromDefaultLibrary(this.#services.program, this.symbolAt(parameters.parent.typeName))
    );
  }

  public isExplicitStringDomainUnion(node: ESTree.TSUnionType): boolean {
    if (!isStringDomainUnion(this.#services.getTypeAtLocation(node))) {
      return false;
    }

    let stringBranches = 0;

    for (const part of node.types) {
      const type = this.#services.getTypeAtLocation(part);

      if (!isIntrinsicUndefinedType(type) && !isIntrinsicNeverType(type)) {
        stringBranches += 1;
      }

      if (stringBranches > 1) {
        return true;
      }
    }

    return false;
  }

  public isStringDomainCandidate(declaration: ESTree.VariableDeclarator): boolean {
    const object = stringDomainObject(declaration, this.#sourceCode);

    if (object === undefined) {
      return false;
    }

    if (object.properties.length === 0) {
      return (
        declaration.init !== null &&
        initializer(declaration.init).hasConstAssertion &&
        declaration.id.type === AST_NODE_TYPES.Identifier &&
        upperCaseName.test(declaration.id.name)
      );
    }

    return object.properties.some((property) => {
      return (
        property.type === AST_NODE_TYPES.Property &&
        (isStringLiteral(property.value) ||
          (property.value.type === AST_NODE_TYPES.BinaryExpression &&
            property.value.operator === '+' &&
            (isStringLiteral(property.value.left) || isStringLiteral(property.value.right))))
      );
    });
  }

  #compilerSymbol(symbol: ts.Symbol | undefined): ts.Symbol | undefined {
    if (symbol === undefined) {
      return undefined;
    }

    return this.#checker.getExportSymbolOfSymbol(
      isSymbolFlagSet(symbol, ts.SymbolFlags.Alias) ? this.#checker.getAliasedSymbol(symbol) : symbol,
    );
  }
}
