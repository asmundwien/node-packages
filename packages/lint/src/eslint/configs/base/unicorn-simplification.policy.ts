import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornSimplificationRulesOptions } from './unicorn-simplification.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornSimplificationRules = materializeRules({
  'unicorn/no-double-comparison': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-double-comparison']],
    explanation:
      'Combine equivalent comparisons of the same operands so reviewers inspect one relation instead of redundant logical alternatives.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-negated-array-predicate': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-negated-array-predicate']],
    explanation:
      'Use direct complementary array predicates so reviewers do not have to invert a negated predicate call mentally.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-negated-comparison': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-negated-comparison']],
    explanation: 'Use direct comparison operators so reviewers read the tested relation without an outer negation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-negation-in-equality-check': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-negation-in-equality-check']],
    explanation:
      "Compare boolean relationships directly so an operand's negation does not obscure the intended equality test.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-redundant-comparison': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-redundant-comparison']],
    explanation:
      'Remove comparisons already implied by an equality guard so reviewers inspect only conditions that affect the outcome.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-subtraction-comparison': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-subtraction-comparison']],
    explanation:
      'Compare operands directly rather than subtracting against zero so reviewers read the relation without reconstructing arithmetic.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-array-flat-depth': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-array-flat-depth']],
    explanation: "Omit flat()'s default depth of one so ordinary shallow flattening has one selected spelling.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-array-flat-map': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-array-flat-map']],
    explanation:
      'Use map() when no flattening is needed so reviewers do not infer a nested-array contract that the callback never produces.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-array-splice-count': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-array-splice-count']],
    explanation: 'Omit redundant splice counts where supported so full-tail deletion has one recognizable expression.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-boolean-comparison': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-boolean-comparison']],
    explanation:
      'Use boolean conditions directly where equivalent so reviewers need not decode redundant true or false comparisons.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-default-arguments': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-default-arguments']],
    explanation:
      "Omit arguments equal to defaults so explicit call arguments identify actual deviations from the API's default contract.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-fetch-options': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-fetch-options']],
    explanation:
      'Omit fetch options that repeat defaults so reviewers can distinguish intentional transport choices from redundant configuration.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-global-this': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-global-this']],
    explanation:
      'Omit unnecessary globalThis qualification so explicit global access identifies cases that actually require it.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-nested-ternary': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-nested-ternary']],
    explanation:
      'Collapse equivalent nested ternary branches so reviewers do not infer an extra decision that never changes the value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-polyfills': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-polyfills']],
    explanation:
      'Use supported builtins rather than redundant polyfills so generated code follows the selected runtime API contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-slice-end': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-slice-end']],
    explanation: 'Omit redundant slice end arguments so copying through the end has one selected expression.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-splice': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-splice']],
    explanation:
      'Use simpler matched array operations instead of splice() so reviewers can identify the required mutation without interpreting general-purpose arguments.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-unnecessary-string-trim': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-unnecessary-string-trim']],
    explanation:
      'Omit trimming made irrelevant by the matched prefix or suffix test so reviewers inspect only operations that affect the result.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/no-zero-fractions': {
    configuration: ['error', ...unicornSimplificationRulesOptions['unicorn/no-zero-fractions']],
    explanation: 'Remove redundant decimal zeros so equivalent numbers use one searchable spelling.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
