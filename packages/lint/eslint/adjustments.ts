import { ruleOptions } from '@asmundwien/lint/eslint';

import type { architecture } from './architecture.ts';
import type { Adjustment } from '@asmundwien/lint/eslint';

export const adjustments = {
  'dictionary-naming': {
    intent: 'Preserve external rule and settings dictionary keys throughout TypeScript source.',
    rules: {
      '@typescript-eslint/naming-convention': {
        configuration: [
          'error',
          ...ruleOptions.typescript['@typescript-eslint/naming-convention'],
          { format: [], modifiers: ['requiresQuotes'], selector: 'objectLiteralProperty' },
        ],
        explanation:
          'External rule and settings dictionaries require quoted property spellings; ordinary identifiers retain baseline naming checks.',
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
    },
    scope: {
      files: '**/*.{ts,tsx,mts,cts}',
      kind: 'pattern',
    },
  },
  'native-boundary-predicates': {
    ignores: ['**/*.test.ts'],
    intent: 'Classify native syntax and schema-validated options before analysis, excluding visitors and tests.',
    rules: {
      'local/no-runtime-typeof': {
        configuration: ['error', { allowInTypeGuards: true }],
        explanation:
          'Explicit type predicates classify native child values and schema-validated options; runtime typeof outside annotated guards remains prohibited.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'compatibility',
      },
    },
    scope: {
      files: 'src/eslint/plugins/{local/analysis/*,local/predicates/*,effect/predicates/*,shared/create-rule}.ts',
      kind: 'pattern',
    },
  },
  'native-eslint-compatibility': {
    ignores: ['**/*.test.ts'],
    intent: 'Analyze native parser and compiler graphs, excluding tests, runner adapters and policy composition.',
    rules: {
      '@typescript-eslint/prefer-readonly-parameter-types': {
        configuration: 'off',
        explanation:
          'Native analysis accepts parser-owned mutable graphs without a declaration-name allowlist. Project-owned inputs here also lose deep readonly checks. no-param-reassign still checks direct parameter-property writes, but not mutation through aliases or methods.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'compatibility',
      },
      eqeqeq: {
        configuration: ['error', 'always', { null: 'ignore' }],
        explanation:
          'Native absent-node guards may equate null and undefined; every comparison unrelated to null remains strict.',
        kind: 'relax',
        purposes: ['correctness'],
        reason: 'compatibility',
      },
      'no-eq-null': {
        configuration: 'off',
        explanation:
          'Native guards may test null together with undefined; eqeqeq still rejects every other coercive comparison.',
        kind: 'relax',
        purposes: ['correctness'],
        reason: 'compatibility',
      },
      'unicorn/no-null': {
        configuration: 'off',
        explanation:
          'ESTree and lexical-scope interfaces use null for absent nodes; native analysis preserves that protocol.',
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
    },
    scope: { kind: 'layers', layers: ['rule-visitors', 'analysis', 'predicates', 'plugin-shared'] },
  },
  'native-visitors': {
    ignores: ['**/*.test.ts'],
    intent: 'Implement syntax and compiler-backed ESLint visitors, excluding tests and shared analysis.',
    rules: {
      '@typescript-eslint/naming-convention': {
        configuration: [
          'error',
          ...ruleOptions.typescript['@typescript-eslint/naming-convention'].map((option) => {
            return option.selector === 'objectLiteralProperty'
              ? { ...option, format: [...option.format, 'PascalCase'] }
              : option;
          }),
          { format: ['camelCase', 'PascalCase'], selector: 'objectLiteralMethod' },
          { format: [], modifiers: ['requiresQuotes'], selector: ['objectLiteralMethod', 'objectLiteralProperty'] },
        ],
        explanation:
          'AST visitor methods and properties require PascalCase kinds and quoted selectors; bindings and other identifiers retain baseline selectors.',
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
    },
    scope: { kind: 'layers', layers: ['rule-visitors'] },
  },
  'rule-tests': {
    intent: 'Exercise diagnostics and fixes through native RuleTester suites, not production code or other tests.',
    rules: {
      'unicorn/no-null': {
        configuration: 'off',
        explanation:
          'RuleTester requires output null for no-fix assertions, and native rule schemas accept null options; production sentinel choices remain separate.',
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
      'vitest/require-hook': {
        configuration: ['error', { allowedFunctionCalls: ['tester.run'] }],
        explanation: 'tester.run registers cases during collection; unrelated top-level setup still requires hooks.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'compatibility',
      },
    },
    scope: {
      files: 'src/eslint/plugins/{local,effect}/visitors/*.test.ts',
      kind: 'pattern',
    },
  },
} satisfies Readonly<Record<string, Adjustment<keyof typeof architecture.layers>>>;
