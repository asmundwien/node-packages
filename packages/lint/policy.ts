import { ruleOptions } from '@asmundwien/lint/eslint/policy';

import { adjustments } from './eslint/adjustments.ts';
import { nativeExceptions } from './eslint/native-contracts.ts';

import type { ProtectedPolicy } from '@asmundwien/lint/eslint/policy';

const analysisParameterLimit = 4;
const traversalStatementLimit = 25;
const compactVisitorLineLimit = 75;

export const policy = {
  adjustments,
  exceptions: {
    ...nativeExceptions,
    'src/eslint/configs/node/index.ts': {
      '@typescript-eslint/naming-convention': {
        configuration: [
          'error',
          ...ruleOptions.typescript['@typescript-eslint/naming-convention'],
          { format: [], modifiers: ['requiresQuotes'], selector: 'objectLiteralProperty' },
          { filter: '^__(dirname|filename)$', format: [], selector: 'objectLiteralProperty' },
        ],
        explanation:
          'Node requires the exact __dirname and __filename global keys; every other baseline naming selector remains active.',
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
      'id-length': {
        configuration: ['error', { ...ruleOptions.base['id-length'][0], exceptions: ['n'] }],
        explanation:
          "The n binding preserves eslint-plugin-n's required default-export name; the baseline minimum length remains active for every other identifier.",
        kind: 'relax',
        purposes: ['standardization'],
        reason: 'compatibility',
      },
    },
    'src/eslint/plugins/effect/prefer-effect-match.ts': {
      'max-statements': {
        configuration: ['error', traversalStatementLimit],
        explanation:
          'Duplicate suppression and alternate-chain traversal determine one diagnostic; 25 statements keep recognition together but also permit that review budget for other functions in this file.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
    },
    'src/eslint/plugins/local/assertions/require-safety-comment-for-type-assertion.ts': {
      '@typescript-eslint/max-params': {
        configuration: ['error', { max: analysisParameterLimit }],
        explanation:
          'Four parameters keep assertion syntax and comment boundaries explicit while retaining a reviewed arity ceiling, not proof of cohesion.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
    },
    'src/eslint/plugins/local/collections/no-reduce-accumulator-copy.ts': {
      'max-lines-per-function': {
        configuration: ['error', compactVisitorLineLimit],
        explanation:
          'A 75-line review ceiling retains the reducer visitor factory while bounding function size; it does not establish a sound design.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
      'max-statements': {
        configuration: ['error', traversalStatementLimit],
        explanation: 'Twenty-five statements bound the reviewed accumulator traversal, not its design quality.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
    },
    'src/eslint/plugins/local/exports/require-colocated-unit-tests.test.ts': {
      'vitest/require-hook': {
        configuration: ['error', { allowedFunctionCalls: ['tester.run', 'registerCheckoutAncestorTests'] }],
        explanation:
          'The reviewed registerCheckoutAncestorTests helper only registers cases, like tester.run; unrelated collection setup still requires hooks.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'compatibility',
      },
    },
    'src/eslint/plugins/local/exports/require-colocated-unit-tests.ts': {
      'n/no-sync': {
        configuration: 'off',
        explanation:
          'This synchronous ESLint rule checks sibling source-path metadata during rule creation; other implementations retain asynchronous filesystem requirements.',
        kind: 'relax',
        purposes: ['correctness'],
        reason: 'compatibility',
      },
    },
    'src/eslint/plugins/registry/local.ts': {
      'import-x/max-dependencies': {
        configuration: ['error', { ...ruleOptions.base['import-x/max-dependencies'][0], max: 24 }],
        explanation:
          'The registry maps every rule name to an explicit import; intermediate registries add indirection without separating behavior, so only this composition file permits up to 24 dependencies.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
    },
    'src/eslint/plugins/test/support/rule-tester.ts': {
      'vitest/require-hook': {
        configuration: ['error', { allowedFunctionCalls: ['registerTests'] }],
        explanation:
          'registerTests registers RuleTester cases during describe collection; other setup still requires hooks.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'compatibility',
      },
    },
  },
  ignores: {
    'typed-rule-fixtures': {
      explanation:
        'Compiler fixtures are typed-rule input data, not executable tests or production code; architecture checks still govern their paths and dependencies.',
      files: 'src/eslint/plugins/test/fixtures/**',
      purposes: ['enforcement-integrity'],
      reason: 'scope',
    },
  },
} satisfies ProtectedPolicy;
