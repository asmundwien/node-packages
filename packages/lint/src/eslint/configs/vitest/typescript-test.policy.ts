import { materializeRules } from '../../configuration/materialize-rules.ts';

import { typescriptTestRulesOptions } from './typescript-test.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typescriptTestRules = materializeRules({
  '@typescript-eslint/no-magic-numbers': {
    configuration: ['off', ...typescriptTestRulesOptions['@typescript-eslint/no-magic-numbers']],
    explanation:
      'Typed tests keep literal inputs, expected results and boundary values beside assertions rather than naming every numeric fixture.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'scope',
  },

  '@typescript-eslint/unbound-method': {
    configuration: ['off', ...typescriptTestRulesOptions['@typescript-eslint/unbound-method']],
    explanation:
      'With type-aware linting, vitest/unbound-method replaces this check while permitting method inspection in non-throw matchers and vi.mocked without invoking the method.',
    kind: 'relax',
    purposes: ['correctness'],
    reason: 'covered',
  },

  'vitest/prefer-describe-function-title': {
    configuration: ['error', ...typescriptTestRulesOptions['vitest/prefer-describe-function-title']],
    explanation:
      'Use the tested function or class symbol as its suite title so generated names track API renames instead of retaining stale prose.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-vi-mocked': {
    configuration: ['error', ...typescriptTestRulesOptions['vitest/prefer-vi-mocked']],
    explanation:
      'Use vi.mocked for typed doubles instead of assertions that manufacture a Mock signature outside the selected Vitest API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/require-mock-type-parameters': {
    configuration: ['error', ...typescriptTestRulesOptions['vitest/require-mock-type-parameters']],
    explanation:
      'Give vi.fn an explicit dependency signature; leave importActual and importMock outside this signature convention because they load modules rather than define callable doubles.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/unbound-method': {
    configuration: ['error', ...typescriptTestRulesOptions['vitest/unbound-method']],
    explanation:
      'Preserve receiver checks outside supported matcher inspection, including static methods whose implementations can depend on this.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
