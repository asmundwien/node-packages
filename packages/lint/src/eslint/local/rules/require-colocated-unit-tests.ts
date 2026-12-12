import { realpathSync, statSync } from "node:fs";
import path from "node:path";

import { AST_NODE_TYPES } from "@typescript-eslint/utils";
import { resolve } from "eslint-plugin-import-x/utils";

import { resolveVariable } from "../shared/resolve-variable.ts";

import type { Context, ESTree } from "../types.ts";
import type { TSESLint } from "@typescript-eslint/utils";

const sourceExtensions = ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"];
const testDirectory = /(?:^|\/)(?:test|tests|__tests__)(?:\/|$)/u;
const testSegment = /(?:^|\.)(?:test|spec)(?:\.|$)/u;

const testRegistrationNames = { bench: true, describe: true, it: true, suite: true, test: true } satisfies Record<
  string,
  true
>;

function isTestPath(filename: string) {
  const normalized = filename.replaceAll("\\", "/");

  return testDirectory.test(normalized) || testSegment.test(path.posix.basename(normalized));
}

function sourceCompanions(filename: string) {
  const stem = /^(?<stem>.*)\.test\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename)?.groups?.stem;
  const companions = new Set<string>();

  if (stem === undefined || testSegment.test(path.posix.basename(stem))) {
    return companions;
  }

  for (const extension of sourceExtensions) {
    const candidate = `${stem}.${extension}`;

    if (statSync(candidate, { throwIfNoEntry: false })?.isFile() === true) {
      companions.add(realpathSync(candidate));
    }
  }

  return companions;
}

function resolvedImportChecker(
  context: TSESLint.RuleContext<string, readonly unknown[]>,
  companions: ReadonlySet<string>,
) {
  return (node: ESTree.Node, value: string) => {
    const resolved = resolve(value, context);

    if (resolved === null || resolved === undefined) {
      return;
    }

    const target = realpathSync(resolved);

    if (isTestPath(target)) {
      context.report({ messageId: "testImport", node });
    } else if (companions.size > 0 && !/(?:^|[/\\])node_modules(?:[/\\]|$)/u.test(target) && !companions.has(target)) {
      context.report({ messageId: "companionImport", node });
    }
  };
}

function importChecker(
  context: TSESLint.RuleContext<string, readonly unknown[]>,
  companions: ReadonlySet<string>,
  isRunnerConfig: boolean,
) {
  const checkResolved = resolvedImportChecker(context, companions);

  return (node: ESTree.Node, value: string) => {
    if (isTestPath(value)) {
      context.report({ messageId: "testImport", node });
    } else if (!isRunnerConfig && companions.size === 0 && /^vitest(?:\/|$)/u.test(value)) {
      context.report({ messageId: "testFramework", node });
    } else {
      checkResolved(node, value);
    }
  };
}

function checkRegistration(context: Context, node: ESTree.CallExpression) {
  let { callee } = node;

  while (callee.type === AST_NODE_TYPES.MemberExpression || callee.type === AST_NODE_TYPES.CallExpression) {
    callee = callee.type === AST_NODE_TYPES.MemberExpression ? callee.object : callee.callee;
  }

  if (callee.type !== AST_NODE_TYPES.Identifier || !Object.hasOwn(testRegistrationNames, callee.name)) {
    return;
  }

  const variable = resolveVariable(context.sourceCode, callee);

  if (variable === null || variable.defs.length === 0) {
    context.report({ messageId: "testFramework", node });
  }
}

export const requireColocatedUnitTestsRule: TSESLint.RuleModule<string> = {
  create(context) {
    const filename = context.filename.replaceAll("\\", "/");
    const companions = sourceCompanions(filename);
    const isColocated = companions.size > 0;
    const isRunnerConfig = /(?:^|\/)(?:vitest\.config|vitest\.workspace)\.(?:[cm]?[jt]s)$/u.test(filename);
    const checkImport = importChecker(context, companions, isRunnerConfig);

    return {
      CallExpression(node) {
        if (!isColocated) {
          checkRegistration(context, node);
        }
      },
      ExportAllDeclaration(node) {
        checkImport(node, node.source.value);
      },
      ExportNamedDeclaration(node) {
        if (node.source !== null) {
          checkImport(node, node.source.value);
        }
      },
      ImportDeclaration(node) {
        checkImport(node, node.source.value);
      },
      ImportExpression(node) {
        if (node.source.type === AST_NODE_TYPES.Literal && /^["']/u.test(node.source.raw)) {
          checkImport(node, String(node.source.value));
        } else if (isColocated) {
          context.report({ messageId: "computedImport", node });
        }
      },
      Program(node) {
        if (testDirectory.test(filename)) {
          context.report({ messageId: "testDirectory", node });
        } else if (!isColocated && testSegment.test(path.posix.basename(filename))) {
          context.report({ messageId: "colocate", node });
        }
      },
      TSImportEqualsDeclaration(node) {
        if (node.moduleReference.type === AST_NODE_TYPES.TSExternalModuleReference) {
          checkImport(node, node.moduleReference.expression.value);
        }
      },
      TSImportType(node) {
        checkImport(node, node.source.value);
      },
    };
  },
  meta: {
    messages: {
      colocate: "Use a single .test suffix beside a same-basename source file; source and test extensions may differ.",
      companionImport: "Import workspace production code only through this test's same-basename source companion.",
      computedImport: "Use a string literal import in tests so its source companion can be checked.",
      testDirectory: "Keep tests and their helpers in the owning source file's .test sibling, not a test directory.",
      testFramework:
        "Use the test framework only in a colocated .test file; runner imports belong in Vitest configuration.",
      testImport:
        "Do not import or re-export test files or test directories; keep test-only helpers in the owning .test file.",
    },
    schema: [],
    type: "problem",
  },
};
