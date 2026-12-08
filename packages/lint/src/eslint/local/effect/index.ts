import { runnerConfigFiles, testFiles } from "../../vitest/index.ts";

import {
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from "./effect-option-rules.ts";
import { effectRegistry } from "./effect-registry.ts";
import { effectRules } from "./effect-rules.ts";

import type { ESLint, Linter } from "eslint";

const testSuffixFiles = ["**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"];

export const effect: Linter.Config[] = [
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    name: "@asmundwien/lint/local-effect",

    // SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
    plugins: { "local-effect": effectRegistry as ESLint.Plugin },
    rules: effectRules,
  },
  {
    files: testSuffixFiles,
    name: "@asmundwien/lint/local-effect/runner-test-suffix",
    rules: { "no-restricted-syntax": ["error", ...effectRunnerTestSuffixRulesOptions["no-restricted-syntax"]] },
  },
  {
    files: testFiles,
    ignores: [...runnerConfigFiles, ...testSuffixFiles],
    name: "@asmundwien/lint/local-effect/test",
    rules: { "no-restricted-syntax": ["error", ...effectTestRulesOptions["no-restricted-syntax"]] },
  },
  {
    files: testSuffixFiles,
    ignores: runnerConfigFiles,
    name: "@asmundwien/lint/local-effect/test-suffix",
    rules: { "no-restricted-syntax": ["error", ...effectTestSuffixRulesOptions["no-restricted-syntax"]] },
  },
];

export {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from "./effect-option-rules.ts";
