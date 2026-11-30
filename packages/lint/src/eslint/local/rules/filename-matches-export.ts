import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import type { CreateRule, ESTree } from '../types.ts';

const frameworkFilenames: Readonly<Record<string, true>> = {
  default: true,
  error: true,
  forbidden: true,
  'global-error': true,
  'global-not-found': true,
  instrumentation: true,
  'instrumentation-client': true,
  layout: true,
  loading: true,
  middleware: true,
  'not-found': true,
  page: true,
  proxy: true,
  route: true,
  template: true,
  unauthorized: true,
};

function isCallableInitializer(node: ESTree.Expression | null): boolean {
  if (node === null) {
    return false;
  }

  switch (node.type) {
    case AST_NODE_TYPES.ArrowFunctionExpression:
    case AST_NODE_TYPES.FunctionExpression:
      return true;
    case AST_NODE_TYPES.TSAsExpression:
    case AST_NODE_TYPES.TSSatisfiesExpression:
    case AST_NODE_TYPES.TSNonNullExpression:
    case AST_NODE_TYPES.TSTypeAssertion:
      return isCallableInitializer(node.expression);
    default:
      return false;
  }
}

function kebabName(name: string): string {
  return name
    .replace(/([A-Z]+)([A-Z][a-z])/gu, '$1-$2')
    .replace(/([a-z\d])([A-Z])/gu, '$1-$2')
    .replace(/_/gu, '-')
    .toLowerCase();
}

export const filenameMatchesExportRule: CreateRule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Match a module filename to its single public function or component.',
    },
    schema: [],
    messages: {
      filenameMatchesExport: 'Name this file "{{expected}}" to match its public callable "{{name}}".',
    },
  },
  create(context) {
    const filename = context.filename.replace(/\\/gu, '/');
    const basename = filename.slice(filename.lastIndexOf('/') + 1);
    const extension = /\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(basename)?.[0];

    if (extension === undefined) {
      return {};
    }

    const stem = basename.slice(0, -extension.length);

    if (
      stem === 'index' ||
      frameworkFilenames[stem] === true ||
      /(?:^|\.)(?:test|spec|stories|story|config)(?:\.|$)/u.test(stem) ||
      /(?:^|\/)(?:__tests__|__mocks__|__stories__|tests?|stories)(?:\/|$)/u.test(filename)
    ) {
      return {};
    }

    return {
      'Program:exit'(program: ESTree.Program) {
        const localCallables = new Set<string>();
        const publicCallables = new Map<string, ESTree.Node>();

        function collectDeclaration(declaration: ESTree.Node): void {
          if (
            (declaration.type === AST_NODE_TYPES.FunctionDeclaration ||
              declaration.type === AST_NODE_TYPES.TSDeclareFunction) &&
            declaration.id !== null
          ) {
            localCallables.add(declaration.id.name);
          } else if (declaration.type === AST_NODE_TYPES.VariableDeclaration) {
            for (const binding of declaration.declarations) {
              if (binding.id.type === AST_NODE_TYPES.Identifier && isCallableInitializer(binding.init)) {
                localCallables.add(binding.id.name);
              }
            }
          }
        }

        function collectPublicDeclaration(declaration: ESTree.Node): void {
          if (
            (declaration.type === AST_NODE_TYPES.FunctionDeclaration ||
              declaration.type === AST_NODE_TYPES.TSDeclareFunction) &&
            declaration.id !== null
          ) {
            publicCallables.set(declaration.id.name, declaration.id);
          } else if (declaration.type === AST_NODE_TYPES.VariableDeclaration) {
            for (const binding of declaration.declarations) {
              if (binding.id.type === AST_NODE_TYPES.Identifier && localCallables.has(binding.id.name)) {
                publicCallables.set(binding.id.name, binding.id);
              }
            }
          }
        }

        for (const statement of program.body) {
          if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration) {
            if (statement.declaration !== null) {
              collectDeclaration(statement.declaration);
            }
          } else if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration) {
            collectDeclaration(statement.declaration);
          } else {
            collectDeclaration(statement);
          }
        }

        for (const statement of program.body) {
          if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration) {
            if (statement.exportKind === 'type' || statement.source !== null) {
              continue;
            }

            if (statement.declaration !== null) {
              collectPublicDeclaration(statement.declaration);
            }

            for (const specifier of statement.specifiers) {
              if (specifier.exportKind === 'type' || specifier.local.type !== AST_NODE_TYPES.Identifier) {
                continue;
              }

              if (localCallables.has(specifier.local.name)) {
                const publicName = specifier.exported.type === AST_NODE_TYPES.Identifier
                  ? specifier.exported.name
                  : specifier.exported.value;
                publicCallables.set(publicName === 'default' ? specifier.local.name : publicName, specifier.exported);
              }
            }
          } else if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration) {
            if (statement.declaration.type === AST_NODE_TYPES.Identifier) {
              if (localCallables.has(statement.declaration.name)) {
                publicCallables.set(statement.declaration.name, statement.declaration);
              }
            } else {
              collectPublicDeclaration(statement.declaration);
            }
          }
        }

        if (publicCallables.size !== 1) {
          return;
        }

        for (const [name, node] of publicCallables) {
          const expectedStem = kebabName(name);

          if (stem !== expectedStem) {
            context.report({
              node,
              messageId: 'filenameMatchesExport',
              data: { expected: `${expectedStem}${extension}`, name },
            });
          }
        }
      },
    };
  },
};
