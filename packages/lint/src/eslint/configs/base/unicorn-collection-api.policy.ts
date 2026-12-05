import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornCollectionApiRulesOptions } from './unicorn-collection-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornCollectionApiRules = materializeRules({
  'unicorn/prefer-array-flat': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-flat']],
    explanation:
      'Use flat() for flattening so reviewers do not reconstruct the intent of concatenation or reducer code.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-array-from-async': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-from-async']],
    explanation:
      'Use Array.fromAsync() for asynchronous collection so generated code follows one supported collection API.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-array-from-range': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-from-range']],
    explanation:
      'Express range construction with Array.from({length}, ...) so reviewers can identify the range size and mapping together.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-array-index-of': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-index-of']],
    explanation:
      'Use indexOf() or lastIndexOf() for direct item lookup so equality-only searches have one recognizable form.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-array-iterable-methods': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-iterable-methods']],
    explanation:
      'Iterate values directly or use keys() when only indexes matter so loop bindings state which part is consumed.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-array-some': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-array-some']],
    explanation:
      'Use some() for existence predicates so consumers see a boolean question rather than an incidental match or count.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-at': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-at']],
    explanation:
      'Use at() for the supported indexed-access patterns so reviewers see one API for positive and negative positions.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-direct-iteration': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-direct-iteration']],
    explanation:
      'Iterate supported values directly so explicit default iterator calls do not add another spelling of the same loop.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-group-by': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-group-by']],
    explanation:
      'Use Object.groupBy() or Map.groupBy() so reviewers recognize grouping without tracing a custom accumulator.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-has-check': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-has-check']],
    explanation:
      'Use has() for supported membership checks so existence tests do not depend on interpreting retrieved values.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-includes': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-includes']],
    explanation:
      'Use includes() for direct membership questions so reviewers do not decode index sentinels or equality callbacks.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-includes-over-repeated-comparisons': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-includes-over-repeated-comparisons']],
    explanation:
      'Use includes() for repeated equality alternatives so reviewers see one candidate list and one tested value.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-iterable-in-constructor': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-iterable-in-constructor']],
    explanation:
      'Pass iterables to collection constructors so initial contents are explicit rather than assembled through repeated insertion.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-iterator-to-array': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-iterator-to-array']],
    explanation: 'Use iterator toArray() for materialization so reviewers can identify the explicit conversion point.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-map-from-entries': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-map-from-entries']],
    explanation:
      'Use Map for recognized map-like entry collections so key storage follows an explicit collection contract.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-negative-index': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-negative-index']],
    explanation: 'Use negative indexes where supported so end-relative access does not repeat length arithmetic.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-object-define-properties': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-object-define-properties']],
    explanation:
      'Define multiple descriptors with Object.defineProperties() so reviewers inspect a related property contract together.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-object-destructuring-defaults': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-object-destructuring-defaults']],
    explanation:
      'Use destructuring defaults so per-property fallback behavior appears beside each binding rather than inside a spread merge.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-object-from-entries': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-object-from-entries']],
    explanation:
      'Use Object.fromEntries() for entry-to-object conversion so reviewers recognize the transformation without tracing an accumulator.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-object-iterable-methods': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-object-iterable-methods']],
    explanation:
      'Select keys(), values(), or entries() to match consumed data so iteration does not imply unused key or value dependencies.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-set-methods': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-set-methods']],
    explanation:
      'Use Set methods for set operations so reviewers can identify union, intersection, and related intent without tracing custom loops.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-simple-sort-comparator': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-simple-sort-comparator']],
    explanation:
      "Use the rule's simple sort comparator form so reviewers can identify ordering without equivalent conditional branches.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-single-object-destructuring': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-single-object-destructuring']],
    explanation:
      'Use one destructuring declaration per local const source so reviewers find extracted dependencies together.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-spread': {
    configuration: ['error', ...unicornCollectionApiRulesOptions['unicorn/prefer-spread']],
    explanation:
      "Use spread for the rule's supported copy and concatenation patterns so reviewers see one iterable expansion convention.",
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
