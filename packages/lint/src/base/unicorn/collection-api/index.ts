import { unicornCollectionApiRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const unicornCollectionApiRules = {
  // [standardization] Use flat() for flattening so reviewers do not reconstruct the intent of concatenation or reducer code.
  "unicorn/prefer-array-flat": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-array-flat"]],

  // [standardization] Use Array.fromAsync() for asynchronous collection so generated code follows one supported collection API.
  "unicorn/prefer-array-from-async": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-array-from-async"]],

  // [standardization] Express range construction with Array.from({length}, ...) so reviewers can identify the range size and mapping together.
  "unicorn/prefer-array-from-range": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-array-from-range"]],

  // [standardization] Use indexOf() or lastIndexOf() for direct item lookup so equality-only searches have one recognizable form.
  "unicorn/prefer-array-index-of": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-array-index-of"]],

  // [standardization] Iterate values directly or use keys() when only indexes matter so loop bindings state which part is consumed.
  "unicorn/prefer-array-iterable-methods": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-array-iterable-methods"],
  ],

  // [standardization] Use some() for existence predicates so consumers see a boolean question rather than an incidental match or count.
  "unicorn/prefer-array-some": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-array-some"]],

  // [standardization] Use at() for the supported indexed-access patterns so reviewers see one API for positive and negative positions.
  "unicorn/prefer-at": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-at"]],

  // [standardization] Iterate supported values directly so explicit default iterator calls do not add another spelling of the same loop.
  "unicorn/prefer-direct-iteration": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-direct-iteration"]],

  // [standardization] Use Object.groupBy() or Map.groupBy() so reviewers recognize grouping without tracing a custom accumulator.
  "unicorn/prefer-group-by": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-group-by"]],

  // [standardization] Use has() for supported membership checks so existence tests do not depend on interpreting retrieved values.
  "unicorn/prefer-has-check": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-has-check"]],

  // [standardization] Use includes() for direct membership questions so reviewers do not decode index sentinels or equality callbacks.
  "unicorn/prefer-includes": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-includes"]],

  // [standardization] Use includes() for repeated equality alternatives so reviewers see one candidate list and one tested value.
  "unicorn/prefer-includes-over-repeated-comparisons": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-includes-over-repeated-comparisons"],
  ],

  // [standardization] Pass iterables to collection constructors so initial contents are explicit rather than assembled through repeated insertion.
  "unicorn/prefer-iterable-in-constructor": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-iterable-in-constructor"],
  ],

  // [standardization] Use iterator toArray() for materialization so reviewers can identify the explicit conversion point.
  "unicorn/prefer-iterator-to-array": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-iterator-to-array"],
  ],

  // [standardization] Use Map for recognized map-like entry collections so key storage follows an explicit collection contract.
  "unicorn/prefer-map-from-entries": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-map-from-entries"]],

  // [standardization] Use negative indexes where supported so end-relative access does not repeat length arithmetic.
  "unicorn/prefer-negative-index": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-negative-index"]],

  // [standardization] Define multiple descriptors with Object.defineProperties() so reviewers inspect a related property contract together.
  "unicorn/prefer-object-define-properties": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-object-define-properties"],
  ],

  // [standardization] Use destructuring defaults so per-property fallback behavior appears beside each binding rather than inside a spread merge.
  "unicorn/prefer-object-destructuring-defaults": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-object-destructuring-defaults"],
  ],

  // [standardization] Use Object.fromEntries() for entry-to-object conversion so reviewers recognize the transformation without tracing an accumulator.
  "unicorn/prefer-object-from-entries": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-object-from-entries"],
  ],

  // [standardization] Select keys(), values(), or entries() to match consumed data so iteration does not imply unused key or value dependencies.
  "unicorn/prefer-object-iterable-methods": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-object-iterable-methods"],
  ],

  // [standardization] Use Set methods for set operations so reviewers can identify union, intersection, and related intent without tracing custom loops.
  "unicorn/prefer-set-methods": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-set-methods"]],

  // [standardization] Use the rule's simple sort comparator form so reviewers can identify ordering without equivalent conditional branches.
  "unicorn/prefer-simple-sort-comparator": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-simple-sort-comparator"],
  ],

  // [standardization] Use one destructuring declaration per local const source so reviewers find extracted dependencies together.
  "unicorn/prefer-single-object-destructuring": [
    "error",
    ...unicornCollectionApiRulesOptions["unicorn/prefer-single-object-destructuring"],
  ],

  // [standardization] Use spread for the rule's supported copy and concatenation patterns so reviewers see one iterable expansion convention.
  "unicorn/prefer-spread": ["error", ...unicornCollectionApiRulesOptions["unicorn/prefer-spread"]],
} satisfies Linter.RulesRecord;

export { unicornCollectionApiRulesOptions } from "./options.ts";
