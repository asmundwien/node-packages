import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import type { TSESLint, TSESTree } from "@typescript-eslint/utils";

type DeclarationContext = Readonly<Pick<TSESLint.RuleContext<string, readonly unknown[]>, "sourceCode">>;

type ExportContext = Readonly<Pick<TSESLint.RuleContext<string, readonly unknown[]>, "report">>;

type LocalNames = ReadonlyMap<string, boolean>;

function collectLocalNames(context: DeclarationContext, program: TSESTree.Program): LocalNames {
  const localNames = new Map<string, boolean>();

  for (const statement of program.body) {
    const declaration = statement.type === AST_NODE_TYPES.ExportNamedDeclaration ? statement.declaration : statement;

    if (
      declaration === null ||
      declaration.type === AST_NODE_TYPES.ImportDeclaration ||
      declaration.type === AST_NODE_TYPES.TSImportEqualsDeclaration ||
      declaration.type === AST_NODE_TYPES.ExportDefaultDeclaration ||
      (declaration.type === AST_NODE_TYPES.VariableDeclaration &&
        (declaration.kind === "using" || declaration.kind === "await using"))
    ) {
      continue;
    }

    const isTypeOnly =
      declaration.type === AST_NODE_TYPES.TSInterfaceDeclaration ||
      declaration.type === AST_NODE_TYPES.TSTypeAliasDeclaration;

    for (const variable of context.sourceCode.getDeclaredVariables(declaration)) {
      localNames.set(variable.name, isTypeOnly && localNames.get(variable.name) !== false);
    }
  }

  return localNames;
}

function reportExportList(
  context: ExportContext,
  statement: TSESTree.ExportNamedDeclaration,
  localNames: LocalNames,
): void {
  if (statement.source !== null) {
    return;
  }

  for (const specifier of statement.specifiers) {
    const localName = specifier.local.name;
    const isTypeOnlyExport = statement.exportKind === "type" || specifier.exportKind === "type";

    if (isTypeOnlyExport && localNames.get(localName) !== true) {
      continue;
    }

    const publicName =
      specifier.exported.type === AST_NODE_TYPES.Identifier ? specifier.exported.name : specifier.exported.value;

    if (localName === publicName && localNames.has(localName)) {
      context.report({
        data: { name: localName },
        messageId: "preferDirectNamedExport",
        node: specifier,
      });
    }
  }
}

export const preferDirectNamedExportsRule: TSESLint.RuleModule<string> = {
  create(context) {
    return {
      "Program:exit"(program: TSESTree.Program) {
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
      description: "Export local declarations directly instead of through same-name export lists.",
    },
    messages: {
      preferDirectNamedExport: 'Export "{{name}}" at its declaration instead of in an export list.',
    },
    schema: [],
    type: "suggestion",
  },
};
