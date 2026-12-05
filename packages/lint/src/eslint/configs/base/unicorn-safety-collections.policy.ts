import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornSafetyRulesOptions } from './unicorn-safety.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornSafetyCollectionsRules = materializeRules({
  'unicorn/no-array-callback-reference': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-array-callback-reference']],
    explanation:
      'Wrap array callbacks explicitly so index and array arguments do not accidentally become extra parameters to the referenced function.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-array-fill-with-reference-type': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-array-fill-with-reference-type']],
    explanation:
      'Avoid filling arrays with one reference value because mutating one apparent element then changes every aliased element.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-boolean-sort-comparator': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-boolean-sort-comparator']],
    explanation:
      'Return signed ordering results from comparators because booleans cannot distinguish every required ordering direction.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-collection-bracket-access': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-collection-bracket-access']],
    explanation:
      'Access collection entries through their APIs because bracket properties do not read or write Map or Set contents.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-duplicate-set-values': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-duplicate-set-values']],
    explanation: 'Catch duplicate Set literal values that silently collapse and can hide a missing intended member.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-impossible-length-comparison': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-impossible-length-comparison']],
    explanation:
      'Catch impossible length or size comparisons before an intended branch becomes permanently unreachable.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-loop-iterable-mutation': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-loop-iterable-mutation']],
    explanation:
      "Do not mutate a loop's iterable during traversal because changing membership can skip, repeat, or indefinitely add work.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-mismatched-map-key': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-mismatched-map-key']],
    explanation:
      'Match Map lookup keys to their guards so checking one entry does not falsely justify reading a different entry.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-new-array': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-new-array']],
    explanation:
      'Reject single-argument Array construction because numeric input creates holes instead of one element; core covers other constructor forms.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-object-methods-with-collections': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-object-methods-with-collections']],
    explanation: 'Use collection APIs because Object methods inspect properties rather than Map or Set entries.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-return-array-push': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-return-array-push']],
    explanation:
      'Do not return push() or unshift() as the updated array because these methods return its numeric length.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/no-unused-iterator-helper': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/no-unused-iterator-helper']],
    explanation:
      'Consume lazy iterator helpers because constructing and discarding them never performs the intended iteration.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-array-slice': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-array-slice']],
    explanation: 'Use slice() for reading a range so extraction does not unexpectedly mutate the source array.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/prefer-get-or-insert-computed': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/prefer-get-or-insert-computed']],
    explanation:
      "Compute map defaults only when insertion is needed so an existing key does not trigger the fallback's side effects.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'unicorn/require-array-sort-compare': {
    configuration: ['error', ...unicornSafetyRulesOptions['unicorn/require-array-sort-compare']],
    explanation:
      'Supply sort comparators so numeric and other intended orders do not silently use the default lexicographic comparison.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
