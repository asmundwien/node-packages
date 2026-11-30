import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import type { CreateRule, ESTree } from '../types.ts';

export const preferDirectNamedExportsRule: CreateRule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Export local declarations directly instead of through same-name export lists.',
    },
    schema: [],
    messages: {
      preferDirectNamedExport: 'Export "{{name}}" at its declaration instead of in an export list.',
    },
  },
  create(context) {
    return {
      'Program:exit'(program: ESTree.Program) {
        const localNames = new Set<string>();

        for (const statement of program.body) {
          const declaration = statement.type === AST_NODE_TYPES.ExportNamedDeclaration
            ? statement.declaration
            : statement;
          if (
            declaration === null ||
            declaration.type === AST_NODE_TYPES.ImportDeclaration ||
            declaration.type === AST_NODE_TYPES.TSImportEqualsDeclaration ||
            declaration.type === AST_NODE_TYPES.ExportDefaultDeclaration
          ) {
            continue;
          }

          for (const variable of context.sourceCode.getDeclaredVariables(declaration)) {
            localNames.add(variable.name);
          }
        }

        for (const statement of program.body) {
          if (statement.type !== AST_NODE_TYPES.ExportNamedDeclaration || statement.source !== null) {
            continue;
          }

          for (const specifier of statement.specifiers) {
            const localName = specifier.local.name;
            const publicName = specifier.exported.type === AST_NODE_TYPES.Identifier
              ? specifier.exported.name
              : specifier.exported.value;

            if (localName === publicName && localNames.has(localName)) {
              context.report({
                node: specifier,
                messageId: 'preferDirectNamedExport',
                data: { name: localName },
              });
            }
          }
        }
      },
    };
  },
};
