import { materializeRules } from '../../configuration/materialize-rules.ts';

import { spacingRulesOptions } from './spacing.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const spacingRules = materializeRules({
  '@stylistic/lines-around-comment': {
    explanation:
      '@stylistic/lines-around-comment and @stylistic/no-multiple-empty-lines; Prettier owns comment layout and blank-line normalization.',
    kind: 'omit',
    purposes: ['standardization'],
    reason: 'covered',
  },
  '@stylistic/no-multiple-empty-lines': {
    explanation:
      '@stylistic/lines-around-comment and @stylistic/no-multiple-empty-lines; Prettier owns comment layout and blank-line normalization.',
    kind: 'omit',
    purposes: ['standardization'],
    reason: 'covered',
  },
  '@stylistic/padding-line-between-statements': {
    configuration: ['error', ...spacingRulesOptions['@stylistic/padding-line-between-statements']],
    explanation: 'Separate declarations and control flow while retaining import, binding and overload groups.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
