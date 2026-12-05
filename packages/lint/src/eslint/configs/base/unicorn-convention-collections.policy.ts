import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornConventionRulesOptions } from './unicorn-convention.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornConventionCollectionsRules = materializeRules({
  'unicorn/consistent-destructuring': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-destructuring']],
    explanation:
      'Use consistent destructured access within matched code so reviewers do not track both local aliases and repeated source property reads.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-empty-array-spread': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-empty-array-spread']],
    explanation:
      'Keep empty and populated array-spread branches in the same iterable form so reviewers can compare alternatives without representation changes.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/consistent-existence-index-check': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/consistent-existence-index-check']],
    explanation:
      'Use consistent index existence comparisons so reviewers can recognize missing-item sentinel handling immediately.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-array-from-fill': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-array-from-fill']],
    explanation:
      'Initialize Array.from() through its mapping callback so reviewers see construction and initial values together rather than a subsequent fill().',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-array-method-this-argument': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-array-method-this-argument']],
    explanation:
      'Use lexical callback context rather than array method this arguments so reviewers follow one receiver convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-confusing-array-splice': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-confusing-array-splice']],
    explanation:
      'Express single-element replacement directly and resolve insertion indexes explicitly so reviewers do not mistake splice(-1, 0, ...) for appending.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-confusing-array-with': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-confusing-array-with']],
    explanation:
      'Use explicit nonnegative replacement indexes with Array.with() rather than negative positions or length so reviewers can identify the intended existing element.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-for-each': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-for-each']],
    explanation:
      'Use for...of instead of forEach() so generated iteration follows the selected statement-based control-flow convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-for-loop': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-for-loop']],
    explanation:
      'Use for...of when indexes serve only to retrieve elements so reviewers see values rather than incidental counter mechanics.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-magic-array-flat-depth': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-magic-array-flat-depth']],
    explanation:
      'Name nontrivial flat() depths so reviewers can connect the flattening level to the intended data structure.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unreadable-array-destructuring': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/no-unreadable-array-destructuring']],
    explanation:
      'Avoid long skipped-position array destructuring so reviewers can identify indexes without counting commas.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/require-array-join-separator': {
    configuration: ['error', ...unicornConventionRulesOptions['unicorn/require-array-join-separator']],
    explanation:
      'Pass join() separators explicitly so reviewers need not infer whether the default comma is intentional.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
