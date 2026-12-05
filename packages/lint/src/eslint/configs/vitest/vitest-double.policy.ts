import { vitestRulesOptions } from './vitest.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const vitestDoubleDecisions = {
  'vitest/consistent-vitest-vi': {
    configuration: ['error', ...vitestRulesOptions['vitest/consistent-vitest-vi']],
    explanation:
      'Use vi rather than vitest for spies and doubles so generated test utilities have one searchable receiver name.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/hoisted-apis-on-top': {
    configuration: ['error', ...vitestRulesOptions['vitest/hoisted-apis-on-top']],
    explanation:
      'Place hoisted APIs first so source order communicates that their setup executes before ordinary statements.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/no-restricted-vi-methods': {
    configuration: ['error', ...vitestRulesOptions['vitest/no-restricted-vi-methods']],
    explanation:
      'Reject automatic mock imports so tests pass doubles through explicit dependencies instead of loading a replaced module.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },

  'vitest/prefer-mock-promise-shorthand': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-mock-promise-shorthand']],
    explanation:
      'Use promise-return shorthand for doubles so generated setup states resolution or rejection without manual Promise callbacks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-mock-return-shorthand': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-mock-return-shorthand']],
    explanation:
      'Use return-value shorthand for constant doubles so generated setup does not hide a fixed value inside an implementation callback.',
    kind: 'enforce',
    purposes: ['standardization'],
  },

  'vitest/prefer-spy-on': {
    configuration: ['error', ...vitestRulesOptions['vitest/prefer-spy-on']],
    explanation:
      "Use vi.spyOn for method spies so generated tests use Vitest's restoration-capable API rather than direct replacement.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions;
