import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import type { TSESLint, TSESTree } from "@typescript-eslint/utils";

type Context = Readonly<Pick<TSESLint.RuleContext<string, readonly unknown[]>, "report">>;

const frameworkFilenames = {
  default: true,
  error: true,
  forbidden: true,
  "global-error": true,
  "global-not-found": true,
  instrumentation: true,
  "instrumentation-client": true,
  layout: true,
  loading: true,
  middleware: true,
  "not-found": true,
  page: true,
  proxy: true,
  route: true,
  template: true,
  unauthorized: true,
} satisfies Readonly<Record<string, true>>;

function isCallableInitializer(node: TSESTree.Expression | null): boolean {
  let expression = node;

  while (expression !== null) {
    if (
      expression.type === AST_NODE_TYPES.ArrowFunctionExpression ||
      expression.type === AST_NODE_TYPES.FunctionExpression
    ) {
      return true;
    }

    if (
      expression.type !== AST_NODE_TYPES.TSAsExpression &&
      expression.type !== AST_NODE_TYPES.TSSatisfiesExpression &&
      expression.type !== AST_NODE_TYPES.TSNonNullExpression &&
      expression.type !== AST_NODE_TYPES.TSTypeAssertion
    ) {
      return false;
    }

    ({ expression } = expression);
  }

  return false;
}

function kebabName(name: string): string {
  return name
    .replaceAll(/(?<acronym>[A-Z]+)(?<word>[A-Z][a-z])/gu, "$<acronym>-$<word>")
    .replaceAll(/(?<lower>[a-z\d])(?<upper>[A-Z])/gu, "$<lower>-$<upper>")
    .replaceAll("_", "-")
    .toLowerCase();
}

function collectLocalDeclaration(declaration: TSESTree.Node, callables: Set<string>): void {
  if (
    (declaration.type === AST_NODE_TYPES.FunctionDeclaration ||
      declaration.type === AST_NODE_TYPES.TSDeclareFunction) &&
    declaration.id !== null
  ) {
    callables.add(declaration.id.name);
  } else if (declaration.type === AST_NODE_TYPES.VariableDeclaration) {
    for (const binding of declaration.declarations) {
      if (binding.id.type === AST_NODE_TYPES.Identifier && isCallableInitializer(binding.init)) {
        callables.add(binding.id.name);
      }
    }
  }
}

function collectLocalCallables(program: TSESTree.Program): Set<string> {
  const callables = new Set<string>();

  for (const statement of program.body) {
    if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration) {
      if (statement.declaration !== null) {
        collectLocalDeclaration(statement.declaration, callables);
      }
    } else if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration) {
      collectLocalDeclaration(statement.declaration, callables);
    } else {
      collectLocalDeclaration(statement, callables);
    }
  }

  return callables;
}

function collectPublicDeclaration(
  declaration: TSESTree.Node,
  localCallables: ReadonlySet<string>,
  publicCallables: Map<string, TSESTree.Node>,
): void {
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

function collectNamedExports(
  statement: TSESTree.ExportNamedDeclaration,
  localCallables: ReadonlySet<string>,
  publicCallables: Map<string, TSESTree.Node>,
): void {
  if (statement.source !== null) {
    return;
  }

  if (statement.declaration !== null) {
    collectPublicDeclaration(statement.declaration, localCallables, publicCallables);
  }

  for (const specifier of statement.specifiers) {
    if (
      statement.exportKind === "type" ||
      specifier.exportKind === "type" ||
      !localCallables.has(specifier.local.name)
    ) {
      continue;
    }

    const publicName =
      specifier.exported.type === AST_NODE_TYPES.Identifier ? specifier.exported.name : specifier.exported.value;

    publicCallables.set(publicName === "default" ? specifier.local.name : publicName, specifier.exported);
  }
}

function collectPublicCallables(
  program: TSESTree.Program,
  localCallables: ReadonlySet<string>,
): Map<string, TSESTree.Node> {
  const publicCallables = new Map<string, TSESTree.Node>();

  for (const statement of program.body) {
    if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration) {
      collectNamedExports(statement, localCallables, publicCallables);
    } else if (statement.type === AST_NODE_TYPES.ExportDefaultDeclaration) {
      if (statement.declaration.type === AST_NODE_TYPES.Identifier) {
        if (localCallables.has(statement.declaration.name)) {
          publicCallables.set(statement.declaration.name, statement.declaration);
        }
      } else {
        collectPublicDeclaration(statement.declaration, localCallables, publicCallables);
      }
    }
  }

  return publicCallables;
}

function reportFilename(
  context: Context,
  program: TSESTree.Program,
  { basename, extension }: { basename: string; extension: string },
): void {
  const publicCallables = collectPublicCallables(program, collectLocalCallables(program));

  if (publicCallables.size !== 1) {
    return;
  }

  for (const [name, node] of publicCallables) {
    const expected = `${kebabName(name)}${extension}`;

    if (basename !== expected) {
      context.report({
        data: { expected, name },
        messageId: "filenameMatchesExport",
        node,
      });
    }
  }
}

export const filenameMatchesExportRule: TSESLint.RuleModule<string> = {
  create(context) {
    const filename = context.filename.replaceAll("\\", "/");
    const basename = filename.slice(filename.lastIndexOf("/") + 1);
    const extension = /(?:\.d\.[cm]?ts|\.(?:[cm]?[jt]s|[jt]sx))$/u.exec(basename)?.[0];

    if (extension === undefined) {
      return {};
    }

    const stem = basename.slice(0, -extension.length);

    if (
      stem === "index" ||
      Object.hasOwn(frameworkFilenames, stem) ||
      /(?:^|\.)(?:test|spec|stories|story|config)(?:\.|$)/u.test(stem) ||
      /(?:^|\/)(?:__tests__|__mocks__|__stories__|tests?|stories)(?:\/|$)/u.test(filename)
    ) {
      return {};
    }

    return {
      "Program:exit"(program: TSESTree.Program) {
        reportFilename(context, program, { basename, extension });
      },
    };
  },
  meta: {
    docs: {
      description: "Match a module filename to its single public function or component.",
    },
    messages: {
      filenameMatchesExport: 'Name this file "{{expected}}" to match its public callable "{{name}}".',
    },
    schema: [],
    type: "suggestion",
  },
};
