import path from "node:path";

import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { resolveVariable } from "../resolve-variable.ts";

import type { TSESLint, TSESTree } from "@typescript-eslint/utils";

type FilenameContext = Readonly<Pick<TSESLint.RuleContext<string, readonly unknown[]>, "filename" | "report">>;

type RegistrationContext = Readonly<Pick<TSESLint.RuleContext<string, readonly unknown[]>, "sourceCode" | "report">>;

type Discovery = Readonly<{
  sourceFile: (filename: string) => string | undefined;
  resolveImport: (source: string, context: TSESLint.RuleContext<string, readonly unknown[]>) => string | undefined;
}>;

const sourceExtensions = ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"];
const testDirectory = /(?:^|\/)(?:test|tests|__tests__)(?:\/|$)/u;
const testSegment = /(?:^|\.)(?:test|spec)(?:\.|$)/u;

const testRegistrationNames = { bench: true, describe: true, it: true, suite: true, test: true } satisfies Record<
  string,
  true
>;

const meta: TSESLint.RuleModule<string>["meta"] = {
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
};

function isTestPath(filename: string) {
  const normalized = filename.replaceAll("\\", "/");

  return testDirectory.test(normalized) || testSegment.test(path.posix.basename(normalized));
}

function sourceCompanions(filename: string, sourceFile: Discovery["sourceFile"]) {
  const stem = /^(?<stem>.*)\.test\.(?:[cm]?[jt]s|[jt]sx)$/u.exec(filename)?.groups?.stem;
  const companions = new Set<string>();

  if (stem === undefined || testSegment.test(path.posix.basename(stem))) {
    return companions;
  }

  for (const extension of sourceExtensions) {
    const canonical = sourceFile(`${stem}.${extension}`);

    if (canonical !== undefined) {
      companions.add(canonical);
    }
  }

  return companions;
}

function resolvedImportChecker(
  context: TSESLint.RuleContext<string, readonly unknown[]>,
  companions: ReadonlySet<string>,
  resolveImport: Discovery["resolveImport"],
) {
  return (node: TSESTree.Node, value: string) => {
    const target = resolveImport(value, context);

    if (target === undefined) {
      return;
    }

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
  discovery: Discovery,
) {
  const filename = context.filename.replaceAll("\\", "/");
  const isRunnerConfig = /(?:^|\/)(?:vitest\.config|vitest\.workspace)\.(?:[cm]?[jt]s)$/u.test(filename);
  const checkResolved = resolvedImportChecker(context, companions, discovery.resolveImport);

  return (node: TSESTree.Node, value: string) => {
    if (isTestPath(value)) {
      context.report({ messageId: "testImport", node });
    } else if (!isRunnerConfig && companions.size === 0 && /^vitest(?:\/|$)/u.test(value)) {
      context.report({ messageId: "testFramework", node });
    } else {
      checkResolved(node, value);
    }
  };
}

function checkFilename(context: FilenameContext, companions: ReadonlySet<string>, node: TSESTree.Program) {
  const filename = context.filename.replaceAll("\\", "/");

  if (testDirectory.test(filename)) {
    context.report({ messageId: "testDirectory", node });
  } else if (companions.size === 0 && testSegment.test(path.posix.basename(filename))) {
    context.report({ messageId: "colocate", node });
  }
}

function checkRegistration(context: RegistrationContext, node: TSESTree.CallExpression) {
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

function createListeners(context: TSESLint.RuleContext<string, readonly unknown[]>, discovery: Discovery) {
  const companions = sourceCompanions(context.filename.replaceAll("\\", "/"), discovery.sourceFile);
  const checkImport = importChecker(context, companions, discovery);

  return {
    CallExpression(node) {
      if (companions.size === 0) {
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
      } else if (companions.size > 0) {
        context.report({ messageId: "computedImport", node });
      }
    },
    Program(node) {
      checkFilename(context, companions, node);
    },
    TSImportEqualsDeclaration(node) {
      if (node.moduleReference.type === AST_NODE_TYPES.TSExternalModuleReference) {
        checkImport(node, node.moduleReference.expression.value);
      }
    },
    TSImportType(node) {
      checkImport(node, node.source.value);
    },
  } satisfies TSESLint.RuleListener;
}

export function createColocatedUnitTestsRule(discovery: Discovery): TSESLint.RuleModule<string> {
  return {
    create(context) {
      return createListeners(context, discovery);
    },
    meta,
  };
}
