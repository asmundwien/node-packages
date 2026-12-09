import plugin from "@vitest/eslint-plugin";
import { defineConfig } from "eslint/config";

import { vitestRules } from "./rules/index.ts";
import { snapshotRules } from "./snapshots/index.ts";
import { typescriptTestRules } from "./typescript-test/index.ts";

import type { Linter } from "eslint";

export const testFiles = [
  "**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
  "**/{test,tests,__tests__}/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}",
];

const typedTestFiles = ["**/*.{test,spec}.{ts,tsx,mts,cts}", "**/{test,tests,__tests__}/**/*.{ts,tsx,mts,cts}"];

// Runner configuration remains configuration even when it lives beside test files.
export const runnerConfigFiles = [
  "**/{vitest,vite,jest,playwright,cypress,karma,ava}.config.*",
  "**/vitest.workspace.*",
  "**/.mocharc.*",
];

export const vitest: Linter.Config[] = defineConfig(
  {
    files: testFiles,
    ignores: runnerConfigFiles,
    name: "@asmundwien/lint/vitest",
    plugins: { vitest: plugin },
    rules: vitestRules,
  },
  {
    files: [...testFiles, "**/__snapshots__/*.snap"],
    ignores: runnerConfigFiles,
    linterOptions: {
      // [enforcement-integrity] Block source-level configuration in snapshot files so generated output cannot weaken the surrounding test policy.
      noInlineConfig: true,

      // [enforcement-integrity] Set unused-suppression diagnostics to errors; noInlineConfig is the active source-suppression protection.
      reportUnusedDisableDirectives: "error",

      // [enforcement-integrity] Set unused inline-policy diagnostics to errors; noInlineConfig remains the active source-configuration protection.
      reportUnusedInlineConfigs: "error",
    },
    name: "@asmundwien/lint/vitest/snapshots",
    plugins: { vitest: plugin },
    rules: snapshotRules,
  },
  {
    files: typedTestFiles,
    ignores: runnerConfigFiles,
    name: "@asmundwien/lint/vitest/typescript",
    rules: typescriptTestRules,
    settings: { vitest: { typecheck: true } },
  },
);

export { vitestRuleOptions } from "./policy-option-rules.ts";

export { vitestRulesOptions } from "./rules/index.ts";
