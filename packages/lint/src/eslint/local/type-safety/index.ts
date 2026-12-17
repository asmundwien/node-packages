import { localRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const typedLocalRules = {
  // [architectural-prevention] Use resolved array identities to reject adjacent eager passes without reporting custom fluent APIs.
  "local/no-array-filter-map": ["error", ...localRulesOptions["local/no-array-filter-map"]],

  // [correctness] Preserve concrete value contracts instead of explicitly erasing them into broad types.
  "local/no-known-value-widening": ["error", ...localRulesOptions["local/no-known-value-widening"]],

  // [correctness] Require concrete input contracts instead of the broad intrinsic object type.
  "local/no-object-parameters": ["error", ...localRulesOptions["local/no-object-parameters"]],

  // [architectural-prevention] Reject repeated copies of growing accumulators on actual array reductions.
  "local/no-reduce-accumulator-copy": ["error", ...localRulesOptions["local/no-reduce-accumulator-copy"]],

  // [architectural-prevention] Keep unknown inputs at predicate boundaries or explicit cause parameters.
  "local/no-unknown-parameters": ["error", ...localRulesOptions["local/no-unknown-parameters"]],

  // [correctness] Return concrete contracts instead of unknown resolved or awaited values.
  "local/no-unknown-returns": ["error", ...localRulesOptions["local/no-unknown-returns"]],

  // [correctness] Give aliases meaningful contracts instead of resolving them to unknown.
  "local/no-unknown-type-aliases": ["error", ...localRulesOptions["local/no-unknown-type-aliases"]],

  // [correctness] Give open dictionary values concrete contracts instead of unchecked or non-specific types.
  "local/no-unsafe-dictionary-type": ["error", ...localRulesOptions["local/no-unsafe-dictionary-type"]],

  // [enforcement-integrity] Preserve known const-binding types instead of erasing and later asserting their contracts.
  "local/no-widen-then-assert": ["error", ...localRulesOptions["local/no-widen-then-assert"]],

  // [standardization] Define finite string domains as canonical const objects with compiler-verified derived types.
  "local/require-canonical-string-domain": ["error", ...localRulesOptions["local/require-canonical-string-domain"]],
} satisfies Linter.RulesRecord;

export { localRulesOptions } from "./options.ts";
