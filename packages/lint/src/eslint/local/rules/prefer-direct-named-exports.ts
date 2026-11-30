import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import type { Context, CreateRule, ESTree } from '../types.ts';

function collectLocalNames(context: Context, program: ESTree.Program): ReadonlySet<string> {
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

  return localNames;
}

function reportExportList(
  context: Context,
  statement: ESTree.ExportNamedDeclaration,
  localNames: ReadonlySet<string>,
): void {
  if (statement.source !== null) {
    return;
  }

  for (const specifier of statement.specifiers) {
    const localName = specifier.local.name;

    const publicName = specifier.exported.type === AST_NODE_TYPES.Identifier
      ? specifier.exported.name
      : specifier.exported.value;

    if (localName === publicName && localNames.has(localName)) {
      context.report({
        data: { name: localName },
        messageId: 'preferDirectNamedExport',
        node: specifier,
      });
    }
  }
}

export const preferDirectNamedExportsRule: CreateRule = {
  create(context) {
    return {
      'Program:exit'(program: ESTree.Program) {
        const localNames = collectLocalNames(context, program);

        for (const statement of program.body) {
          if (statement.type !== AST_NODE_TYPES.ExportNamedDeclaration) {
            continue;
          }

          reportExportList(context, statement, localNames);
        }
      },
    };
  },
  meta: {
    docs: {
      description: 'Export local declarations directly instead of through same-name export lists.',
    },
    messages: {
      preferDirectNamedExport: 'Export "{{name}}" at its declaration instead of in an export list.',
    },
    schema: [],
    type: 'suggestion',
  },
};
