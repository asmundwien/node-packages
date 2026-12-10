import { statSync } from "node:fs";

import { AST_NODE_TYPES } from "@typescript-eslint/utils";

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

function importChecker(context: Context, isFrameworkAllowed: boolean) {
  return (node: ESTree.Node, value: string) => {
    const source = value.replaceAll("\\", "/");

    if (testDirectory.test(source) || testSegment.test(source.slice(source.lastIndexOf("/") + 1))) {
      context.report({ messageId: "testImport", node });
    } else if (!isFrameworkAllowed && /^vitest(?:\/|$)/u.test(source)) {
      context.report({ messageId: "testFramework", node });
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
    const basename = filename.slice(filename.lastIndexOf("/") + 1);
    const match = /^(?<stem>.*)\.test\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename);
    const stem = match?.groups?.stem;
    const sourceBasename = stem?.slice(stem.lastIndexOf("/") + 1);

    const isColocated =
      stem !== undefined &&
      sourceBasename !== undefined &&
      !testSegment.test(sourceBasename) &&
      sourceExtensions.some(
        (extension) => statSync(`${stem}.${extension}`, { throwIfNoEntry: false })?.isFile() === true,
      );

    const isRunnerConfig = /(?:^|\/)(?:vitest\.config|vitest\.workspace)\.(?:[cm]?[jt]s)$/u.test(filename);

    const checkImport = importChecker(context, isColocated || isRunnerConfig);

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
        if (node.source.type === AST_NODE_TYPES.Literal) {
          checkImport(node, String(node.source.value));
        }
      },
      Program(node) {
        if (testDirectory.test(filename)) {
          context.report({ messageId: "testDirectory", node });
        } else if (!isColocated && testSegment.test(basename)) {
          context.report({ messageId: "colocate", node });
        }
      },
    };
  },
  meta: {
    messages: {
      colocate: "Use a single .test suffix beside a same-basename source file; source and test extensions may differ.",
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
