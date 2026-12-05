import { AST_NODE_TYPES, ESLintUtils } from '@typescript-eslint/utils';
import { isIntrinsicNumberType } from 'ts-api-utils';
import ts from 'typescript';

import { createRule } from '../../shared/create-rule.ts';
import {
  declarationContainer,
  domainMemberValue,
  initializer,
  isStringTupleType,
  objectNameForType,
  pascalCaseName,
  upperCaseName,
  valueUnionQueries,
} from '../analysis/finite-domains.ts';
import { StringDomainTypes } from '../analysis/string-domain-types.ts';

import type { ESTree } from '../../shared/types.ts';
import type { ParserServicesWithTypeInformation, TSESLint } from '@typescript-eslint/utils';

const messages = {
  companionType: 'Declare the matching PascalCase type beside the object as (typeof OBJECT)[keyof typeof OBJECT].',
  constObject:
    'Initialize the domain object with an object literal asserted as const. Use satisfies instead of another type assertion.',
  domainMember:
    'Domain members must be explicit UPPER_CASE identifier properties with nonempty string literal values. Spreads, computed keys, shorthand, methods and calculated or nested values are not allowed.',
  domainName: 'Use matching PascalCase type and UPPER_CASE object names, such as InvoiceStatus and INVOICE_STATUS.',
  duplicateValue: "Domain value '{{value}}' is already declared. Give each member a unique string value.",
  emptyDomain: 'A string domain must declare at least one member.',
  exportVisibility: 'The domain object and its companion type must have matching export visibility.',
  literalUnion:
    'Declare this finite string domain with a module-level UPPER_CASE const object as const and its matching PascalCase value-union type instead of an explicit finite string union.',
  mismatchedObject: 'The value query and keyof query must resolve to the same domain object binding.',
  moduleConst: 'Declare the domain object as a module-level const binding.',
  tupleUnion:
    'Use a UPPER_CASE const object as const and its matching PascalCase value-union type instead of a tuple-derived string domain.',
};

type Context = TSESLint.RuleContext<keyof typeof messages, []>;

class StringDomainAnalysis {
  readonly #context: Context;
  readonly #services: ParserServicesWithTypeInformation;
  readonly #checker: ts.TypeChecker;
  readonly #types: StringDomainTypes;
  readonly #validatedObjects = new Set<ESTree.VariableDeclarator>();
  readonly #validatedPairs = new Map<ESTree.VariableDeclarator, Set<ESTree.TSTypeAliasDeclaration>>();

  public constructor(context: Context) {
    this.#context = context;
    this.#services = ESLintUtils.getParserServices(context);
    this.#checker = this.#services.program.getTypeChecker();
    this.#types = new StringDomainTypes(this.#services, context.sourceCode);
  }

  public validateIndex(node: ESTree.TSIndexedAccessType): void {
    if (isIntrinsicNumberType(this.#services.getTypeAtLocation(node.indexType))) {
      if (isStringTupleType(this.#services.getTypeAtLocation(node.objectType), this.#checker)) {
        this.#context.report({ messageId: 'tupleUnion', node });
      }
    } else {
      this.#validateObjectIndex(node);
    }
  }

  public validateUnion(node: ESTree.TSUnionType): void {
    if (
      !this.#types.isExplicitStringDomainUnion(node) ||
      this.#types.isUtilityKeyUnion(node) ||
      (node.parent.type === AST_NODE_TYPES.TSUnionType && this.#types.isExplicitStringDomainUnion(node.parent))
    ) {
      return;
    }

    this.#context.report({ messageId: 'literalUnion', node });
  }

  public validateDeclaration(node: ESTree.VariableDeclarator): void {
    if (!this.#types.isStringDomainCandidate(node)) {
      return;
    }

    const alias = this.#companionFor(node);

    if (alias !== undefined && alias.typeAnnotation.type !== AST_NODE_TYPES.TSTypeLiteral) {
      this.#validatePair(node, alias);
    }
  }

  #validateMember(property: ESTree.ObjectLiteralElement, values: Set<string>): void {
    const value = domainMemberValue(property);

    if (value === undefined) {
      this.#context.report({ messageId: 'domainMember', node: property });

      return;
    }

    if (property.type === AST_NODE_TYPES.Property && values.has(value)) {
      this.#context.report({ data: { value }, messageId: 'duplicateValue', node: property.value });
    }

    values.add(value);
  }

  #validateMembers(object: ESTree.ObjectExpression): void {
    const values = new Set<string>();

    if (object.properties.length === 0) {
      this.#context.report({ messageId: 'emptyDomain', node: object });
    }

    for (const property of object.properties) {
      this.#validateMember(property, values);
    }
  }

  #validateObject(declaration: ESTree.VariableDeclarator): void {
    if (this.#validatedObjects.has(declaration)) {
      return;
    }

    this.#validatedObjects.add(declaration);

    if (
      declaration.parent.kind !== 'const' ||
      declarationContainer(declaration.parent).type !== AST_NODE_TYPES.Program
    ) {
      this.#context.report({ messageId: 'moduleConst', node: declaration.id });
    }

    const value = declaration.init === null ? undefined : initializer(declaration.init);

    if (value?.expression.type !== AST_NODE_TYPES.ObjectExpression || !value.hasConstAssertion) {
      this.#context.report({ messageId: 'constObject', node: declaration.init ?? declaration.id });
    }

    if (value?.expression.type === AST_NODE_TYPES.ObjectExpression) {
      this.#validateMembers(value.expression);
    }
  }

  #companionFor(declaration: ESTree.VariableDeclarator): ESTree.TSTypeAliasDeclaration | undefined {
    if (declaration.id.type !== AST_NODE_TYPES.Identifier) {
      return undefined;
    }

    const { name } = declaration.id;
    const location = this.#services.esTreeNodeToTSNodeMap.get(declaration);
    const symbols = this.#checker.getSymbolsInScope(location, ts.SymbolFlags.Type);

    for (const symbol of symbols) {
      const alias = this.#types.declarationNode(symbol);

      if (
        alias?.type === AST_NODE_TYPES.TSTypeAliasDeclaration &&
        pascalCaseName.test(alias.id.name) &&
        objectNameForType(alias.id.name) === name &&
        declarationContainer(alias) === declarationContainer(declaration.parent)
      ) {
        return alias;
      }
    }

    return undefined;
  }

  #validatePairContract(declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
    if (
      declaration.id.type !== AST_NODE_TYPES.Identifier ||
      !pascalCaseName.test(alias.id.name) ||
      !upperCaseName.test(declaration.id.name) ||
      objectNameForType(alias.id.name) !== declaration.id.name
    ) {
      this.#context.report({ messageId: 'domainName', node: alias.id });
    }

    const query =
      alias.typeAnnotation.type === AST_NODE_TYPES.TSIndexedAccessType
        ? valueUnionQueries(alias.typeAnnotation)
        : undefined;

    const symbol = this.#types.symbolAt(declaration.id);

    if (
      query === undefined ||
      declarationContainer(alias).type !== AST_NODE_TYPES.Program ||
      this.#types.symbolAt(query.object) !== symbol ||
      this.#types.symbolAt(query.keys) !== symbol
    ) {
      this.#context.report({ messageId: 'companionType', node: alias.id });
    }

    if (this.#types.isExported(declaration.id, true) !== this.#types.isExported(alias.id, false)) {
      this.#context.report({ messageId: 'exportVisibility', node: alias.id });
    }
  }

  #validatePair(declaration: ESTree.VariableDeclarator, alias: ESTree.TSTypeAliasDeclaration): void {
    const aliases = this.#validatedPairs.get(declaration) ?? new Set<ESTree.TSTypeAliasDeclaration>();

    if (aliases.has(alias) || declaration.id.type !== AST_NODE_TYPES.Identifier) {
      return;
    }

    aliases.add(alias);
    this.#validatedPairs.set(declaration, aliases);
    this.#validateObject(declaration);
    this.#validatePairContract(declaration, alias);
  }

  #validateIndexedPair(node: ESTree.TSIndexedAccessType, declaration: ESTree.VariableDeclarator): void {
    this.#validateObject(declaration);

    const alias =
      node.parent.type === AST_NODE_TYPES.TSTypeAliasDeclaration ? node.parent : this.#companionFor(declaration);

    if (alias === undefined) {
      this.#context.report({ messageId: 'companionType', node });
    } else {
      this.#validatePair(declaration, alias);
    }
  }

  #validateObjectIndex(node: ESTree.TSIndexedAccessType): void {
    const queries = valueUnionQueries(node);

    if (queries === undefined) {
      return;
    }

    const declaration = this.#types.declarationNode(this.#types.symbolAt(queries.object));

    if (declaration?.type !== AST_NODE_TYPES.VariableDeclarator || !this.#types.isStringDomainCandidate(declaration)) {
      return;
    }

    if (this.#types.symbolAt(queries.keys) !== this.#types.symbolAt(queries.object)) {
      this.#context.report({ messageId: 'mismatchedObject', node: node.indexType });
    }

    this.#validateIndexedPair(node, declaration);
  }
}

export const requireCanonicalStringDomainRule = createRule<[], keyof typeof messages>({
  create(context) {
    if (/\.d\.[cm]?ts$/u.test(context.filename)) {
      return {};
    }

    const analysis = new StringDomainAnalysis(context);

    return {
      TSIndexedAccessType: analysis.validateIndex.bind(analysis),
      TSUnionType: analysis.validateUnion.bind(analysis),
      VariableDeclarator: analysis.validateDeclaration.bind(analysis),
    };
  },
  meta: {
    defaultOptions: [],
    docs: {
      description: 'Require finite string domains to use a named const object and its derived value-union type.',
      requiresTypeChecking: true,
    },
    messages,
    schema: [],
    type: 'problem',
  },
  name: 'require-canonical-string-domain',
});
