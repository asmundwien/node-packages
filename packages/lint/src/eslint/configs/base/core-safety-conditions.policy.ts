import { materializeRules } from '../../configuration/materialize-rules.ts';

import { coreSafetyRulesOptions } from './core-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const coreSafetyConditionsRules = materializeRules({
  eqeqeq: {
    configuration: ['error', ...coreSafetyRulesOptions.eqeqeq],
    explanation: 'Use strict equality so coercion cannot silently equate values with different types.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'for-direction': {
    configuration: ['error', ...coreSafetyRulesOptions['for-direction']],
    explanation:
      'Catch loop updates that move counters away from their stopping conditions before finite processing becomes nonterminating.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'guard-for-in': {
    configuration: ['error', ...coreSafetyRulesOptions['guard-for-in']],
    explanation:
      "Guard for-in bodies so inherited enumerable properties are not processed as the object's own entries.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-case-declarations': {
    configuration: ['error', ...coreSafetyRulesOptions['no-case-declarations']],
    explanation:
      'Isolate lexical declarations from switch case scope so entering another case cannot encounter an uninitialized shared binding.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-compare-neg-zero': {
    configuration: ['error', ...coreSafetyRulesOptions['no-compare-neg-zero']],
    explanation: 'Do not use ordinary equality to distinguish -0 because it compares equal to 0.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-cond-assign': {
    configuration: ['error', ...coreSafetyRulesOptions['no-cond-assign']],
    explanation:
      'Catch assignments in conditions before a mistaken equals sign changes state and tests the assigned value instead of equality.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-constant-binary-expression': {
    configuration: ['error', ...coreSafetyRulesOptions['no-constant-binary-expression']],
    explanation:
      'Catch constant binary outcomes that can hide precedence mistakes or checks that never inspect the intended value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-constant-condition': {
    configuration: ['error', ...coreSafetyRulesOptions['no-constant-condition']],
    explanation: 'Catch constant conditions before an intended branch is unreachable or a loop cannot terminate.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-dupe-else-if': {
    configuration: ['error', ...coreSafetyRulesOptions['no-dupe-else-if']],
    explanation:
      'Catch repeated if-chain conditions before an intended branch is hidden behind an earlier identical condition.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-duplicate-case': {
    configuration: ['error', ...coreSafetyRulesOptions['no-duplicate-case']],
    explanation:
      'Catch repeated switch labels before an intended case becomes unreachable behind the first matching label.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-fallthrough': {
    configuration: ['error', ...coreSafetyRulesOptions['no-fallthrough']],
    explanation:
      'Reject accidental switch fallthrough so handling one case cannot unexpectedly execute the next; explanatory comments mark deliberate fallthrough.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-loop-func': {
    configuration: ['error', ...coreSafetyRulesOptions['no-loop-func']],
    explanation:
      'Avoid loop-created closures over unsafe changing bindings so callbacks do not all observe an unintended later iteration value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-self-compare': {
    configuration: ['error', ...coreSafetyRulesOptions['no-self-compare']],
    explanation: 'Catch self-comparisons that can hide a mistaken operand and make the intended condition ineffective.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unmodified-loop-condition': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unmodified-loop-condition']],
    explanation:
      'Catch loop conditions whose tested variables never change before a terminating loop becomes nonterminating.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unreachable': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unreachable']],
    explanation: 'Catch unreachable statements that can conceal work placed after an unconditional exit.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unreachable-loop': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unreachable-loop']],
    explanation:
      'Catch loops that can execute only once because an unconditional exit may have replaced intended repeated processing.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unsafe-finally': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unsafe-finally']],
    explanation:
      'Keep exits out of finally blocks so cleanup cannot silently replace a pending return or suppress a thrown error.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unsafe-negation': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unsafe-negation']],
    explanation:
      'Parenthesize intended relational negation so operator precedence does not compare a negated boolean instead of the original value.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'no-unsafe-optional-chaining': {
    configuration: ['error', ...coreSafetyRulesOptions['no-unsafe-optional-chaining']],
    explanation:
      'Guard optional-chain results before operations that reject undefined so missing data does not turn a supposedly guarded access into a runtime exception.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'use-isnan': {
    configuration: ['error', ...coreSafetyRulesOptions['use-isnan']],
    explanation: 'Use NaN-aware checks because equality comparisons with NaN never recognize NaN values.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'valid-typeof': {
    configuration: ['error', ...coreSafetyRulesOptions['valid-typeof']],
    explanation:
      'Compare typeof only with valid result strings so misspelled type checks cannot silently become impossible conditions.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
