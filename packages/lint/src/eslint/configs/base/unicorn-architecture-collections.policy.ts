import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornArchitectureRulesOptions } from './unicorn-architecture.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornArchitectureCollectionsRules = materializeRules({
  'unicorn/iteration-fallback-style': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/iteration-fallback-style']],
    explanation:
      'Guard optional loop sources instead of constructing empty fallback collections solely to perform no iterations.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-array-concat-in-loop': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-array-concat-in-loop']],
    explanation:
      'Avoid concat() accumulation in loops because repeated copying can turn linear input processing into quadratic allocation and work.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-array-front-mutation': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-array-front-mutation']],
    explanation:
      'Avoid front-of-array mutation because shifting existing elements can create repeated linear copying during accumulation.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-array-reverse': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-array-reverse']],
    explanation:
      'Use toReversed(), including for standalone calls, so reversing order does not mutate an array that other consumers may share.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-array-sort': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-array-sort']],
    explanation:
      'Use toSorted(), including for standalone calls, so ordering does not mutate an array that other consumers may share.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-array-sort-for-min-max': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-array-sort-for-min-max']],
    explanation: 'Find extrema directly instead of sorting every element solely to read one endpoint.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-duplicate-loops': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-duplicate-loops']],
    explanation:
      'Avoid map() or filter() immediately before iteration so a loop does not require an extra traversal and temporary array.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-unreadable-for-of-expression': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-unreadable-for-of-expression']],
    explanation:
      'Keep loop-source expressions bounded so reviewers can distinguish iterable construction from per-item processing.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-useless-iterator-to-array': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-useless-iterator-to-array']],
    explanation:
      'Remove redundant iterator toArray() conversions so immediate consumers do not force avoidable materialization.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/no-useless-set-construction': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/no-useless-set-construction']],
    explanation:
      'Avoid reconstructing Set results already returned as Sets so generated code does not allocate redundant collections.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-array-find': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-array-find']],
    explanation:
      'Use find() or findLast() when only one match is needed to avoid allocating all matches and scanning beyond it.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-array-flat-map': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-array-flat-map']],
    explanation: 'Use flatMap() for combined mapping and flattening to avoid an intermediate mapped array.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-array-from-map': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-array-from-map']],
    explanation:
      'Map through Array.from() during construction instead of allocating an intermediate array for a subsequent map().',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-array-last-methods': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-array-last-methods']],
    explanation: 'Use last-oriented lookup methods instead of reversing an array solely to search from its end.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-iterator-helpers': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-iterator-helpers']],
    explanation: 'Use iterator helpers instead of materializing temporary arrays solely to transform an iterator.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-iterator-to-array-at-end': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-iterator-to-array-at-end']],
    explanation:
      'Materialize iterator chains at the end so intermediate transformations do not allocate avoidable arrays.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-set-has': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-set-has']],
    explanation: 'Use Set.has() for recognized repeated membership queries to avoid repeated linear array scans.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-set-size': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-set-size']],
    explanation: 'Read Set.size directly instead of materializing an array solely to count its elements.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'unicorn/prefer-single-array-predicate': {
    configuration: ['error', ...unicornArchitectureRulesOptions['unicorn/prefer-single-array-predicate']],
    explanation:
      'Combine compatible some() or every() predicates so one membership question does not require repeated array traversals.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
