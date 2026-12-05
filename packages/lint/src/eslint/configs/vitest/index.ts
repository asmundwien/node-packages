import plugin from '@vitest/eslint-plugin';
import { defineConfig } from 'eslint/config';

import { snapshotRules } from './snapshot.policy.ts';
import { typescriptTestRules } from './typescript-test.policy.ts';
import { vitestRules } from './vitest.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
import type { Linter } from 'eslint';

export const testFiles = [
  '**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
  '**/{test,tests,__tests__}/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
];

const typedTestFiles = ['**/*.{test,spec}.{ts,tsx,mts,cts}', '**/{test,tests,__tests__}/**/*.{ts,tsx,mts,cts}'];

// Runner configuration remains configuration even when it lives beside test files.
export const runnerConfigFiles = [
  '**/{vitest,vite,jest,playwright,cypress,karma,ava}.config.*',
  '**/vitest.workspace.*',
  '**/.mocharc.*',
];

const { configuration: testConfig } = {
  configuration: {
    files: testFiles,
    ignores: runnerConfigFiles,
    name: '@asmundwien/lint/vitest',
    plugins: { vitest: plugin },
  },
  explanation:
    'Apply the Vitest plugin to test and spec files and test directories across supported source extensions. Runner configuration remains configuration even when it lives beside test files, so exclude runner configuration from test policy.',
  purposes: ['correctness'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: snapshotConfig } = {
  configuration: {
    files: [...testFiles, '**/__snapshots__/*.snap'],
    ignores: runnerConfigFiles,
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
    name: '@asmundwien/lint/vitest/snapshots',
    plugins: { vitest: plugin },
  },
  explanation:
    'Apply snapshot policy to tests and external snapshot files, excluding runner configuration. Block source-level configuration in snapshot files so generated output cannot weaken the surrounding test policy. Set unused-suppression diagnostics to errors; noInlineConfig is the active source-suppression protection. Set unused inline-policy diagnostics to errors; noInlineConfig remains the active source-configuration protection.',
  purposes: ['enforcement-integrity'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: typedTestConfig } = {
  configuration: {
    files: typedTestFiles,
    ignores: runnerConfigFiles,
    name: '@asmundwien/lint/vitest/typescript',
    settings: { vitest: { typecheck: true } },
  },
  explanation:
    'Enable type-aware Vitest checks only for typed test files and test directories, excluding runner configuration, so typed matcher and mock rules receive typecheck settings without extending their scope to JavaScript tests.',
  purposes: ['correctness'],
} satisfies ConfigDecision<Linter.Config>;

export const vitest: Linter.Config[] = defineConfig(
  { ...testConfig, rules: vitestRules },
  { ...snapshotConfig, rules: snapshotRules },
  { ...typedTestConfig, rules: typescriptTestRules },
);

export { vitestRuleOptions } from './policy.options.ts';
