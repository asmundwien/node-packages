import { effectRegistry } from '../../plugins/effect/registry.ts';
import { runnerConfigFiles, testFiles } from '../vitest/index.ts';

import { effectRules, effectRunnerTestSuffixRules, effectTestRules, effectTestSuffixRules } from './effect.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
import type { ESLint, Linter } from 'eslint';

const testSuffixFiles = ['**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'];

const { configuration: runtimePolicy } = {
  configuration: {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    name: '@asmundwien/lint/local-effect',
    // SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
    plugins: { 'local-effect': effectRegistry as ESLint.Plugin },
    rules: effectRules,
  },
  explanation: 'Apply the opt-in Effect plugin and runtime policy to every supported source extension.',
  purposes: ['correctness', 'architectural-prevention', 'standardization'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: runnerTestSuffixPolicy } = {
  configuration: {
    files: testSuffixFiles,
    name: '@asmundwien/lint/local-effect/runner-test-suffix',
    rules: effectRunnerTestSuffixRules,
  },
  explanation:
    'Apply baseline and tag restrictions to test suffixes first, including runner-config filenames that later test policies exclude.',
  purposes: ['architectural-prevention', 'standardization'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: testDirectoryPolicy } = {
  configuration: {
    files: testFiles,
    ignores: [...runnerConfigFiles, ...testSuffixFiles],
    name: '@asmundwien/lint/local-effect/test',
    rules: effectTestRules,
  },
  explanation:
    'Test-directory helpers retain service-constructor restrictions and Vitest syntax checks. Exclude runner configs and suffix tests to preserve their separate option replacements.',
  purposes: ['architectural-prevention', 'standardization'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: testSuffixPolicy } = {
  configuration: {
    files: testSuffixFiles,
    ignores: runnerConfigFiles,
    name: '@asmundwien/lint/local-effect/test-suffix',
    rules: effectTestSuffixRules,
  },
  explanation:
    'Apply the final Vitest and tag option replacement to test suffixes except runner configs. Focused test files may import service constructors.',
  purposes: ['architectural-prevention', 'standardization'],
} satisfies ConfigDecision<Linter.Config>;

export const effect: Linter.Config[] = [runtimePolicy, runnerTestSuffixPolicy, testDirectoryPolicy, testSuffixPolicy];

export {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from './effect.options.ts';
