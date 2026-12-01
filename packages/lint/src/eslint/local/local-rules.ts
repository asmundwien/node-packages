import { localRulesOptions } from './local-option-rules.ts';

import type { Linter } from 'eslint';

export const localRules: Linter.RulesRecord = {
  // [standardization] Match a single public operation to its filename so agents can locate the owning implementation deterministically.
  'local/filename-matches-export': ['error', ...localRulesOptions['local/filename-matches-export']],
  // [architectural-prevention] Avoid adjacent eager array passes while retaining lazy iterator pipelines and their callback semantics.
  'local/no-array-filter-map': ['error', ...localRulesOptions['local/no-array-filter-map']],
  // [enforcement-integrity] Reject assertion chains that manufacture a type through an intermediate unchecked contract.
  'local/no-chained-type-assertions': ['error', ...localRulesOptions['local/no-chained-type-assertions']],
  // [standardization] Construct optional fields explicitly rather than hiding omission in a conditional empty-object spread.
  'local/no-conditional-empty-object-spread': ['error', ...localRulesOptions['local/no-conditional-empty-object-spread']],
  // [correctness] Preserve known keys and values rather than widening them into unknown or open object contracts.
  'local/no-known-value-widening': ['error', ...localRulesOptions['local/no-known-value-widening']],
  // [architectural-prevention] Pass doubles through explicit dependencies instead of replacing Vitest or Jest modules.
  'local/no-module-mocking': ['error', ...localRulesOptions['local/no-module-mocking']],
  // [correctness] Require named input contracts instead of accepting arbitrary object values.
  'local/no-object-parameters': ['error', ...localRulesOptions['local/no-object-parameters']],
  // [architectural-prevention] Mutate fresh reducer accumulators instead of repeatedly copying accumulated values.
  'local/no-reduce-accumulator-copy': ['error', ...localRulesOptions['local/no-reduce-accumulator-copy']],
  // [correctness] Call typed functions directly instead of bypassing their call contracts through Reflect.apply.
  'local/no-reflect-apply': ['error', ...localRulesOptions['local/no-reflect-apply']],
  // [correctness] Use typed property access or boundary parsing instead of unchecked Reflect.get calls.
  'local/no-reflect-get': ['error', ...localRulesOptions['local/no-reflect-get']],
  // [architectural-prevention] Parse boundary values instead of ad hoc runtime typeof narrowing; existence probes remain valid.
  'local/no-runtime-typeof': ['error', ...localRulesOptions['local/no-runtime-typeof']],
  // [standardization] Name owned symbols for their domain meaning rather than including the word shape.
  'local/no-shape-in-symbol-names': ['error', ...localRulesOptions['local/no-shape-in-symbol-names']],
  // [architectural-prevention] Keep unknown inputs at predicate boundaries or explicit cause parameters.
  'local/no-unknown-parameters': ['error', ...localRulesOptions['local/no-unknown-parameters']],
  // [correctness] Return explicit value contracts instead of unknown or promises of unknown.
  'local/no-unknown-returns': ['error', ...localRulesOptions['local/no-unknown-returns']],
  // [correctness] Give aliases meaningful contracts instead of resolving them to unknown.
  'local/no-unknown-type-aliases': ['error', ...localRulesOptions['local/no-unknown-type-aliases']],
  // [correctness] Define dictionary values precisely instead of using unchecked or non-specific value contracts.
  'local/no-unsafe-dictionary-type': ['error', ...localRulesOptions['local/no-unsafe-dictionary-type']],
  // [enforcement-integrity] Preserve type evidence instead of erasing it and asserting a narrower contract later.
  'local/no-widen-then-assert': ['error', ...localRulesOptions['local/no-widen-then-assert']],
  // [standardization] Export local declarations at their definitions so visibility changes do not require a separate export list edit.
  'local/prefer-direct-named-exports': ['error', ...localRulesOptions['local/prefer-direct-named-exports']],
  // [standardization] Define finite string domains once as const objects and derive their types from those runtime values.
  'local/require-canonical-string-domain': ['error', ...localRulesOptions['local/require-canonical-string-domain']],
  // [standardization] Place unit tests beside their source while integration and E2E roots retain cross-module scenarios.
  'local/require-colocated-unit-tests': ['error', ...localRulesOptions['local/require-colocated-unit-tests']],
  // [standardization] Separate declarations and control flow with blank lines while retaining compact bindings and overloads.
  'local/require-readable-spacing': ['error', ...localRulesOptions['local/require-readable-spacing']],
  // [enforcement-integrity] Require a nearby nonempty SAFETY justification for every non-const type assertion.
  'local/require-safety-comment-for-type-assertion': ['error', ...localRulesOptions['local/require-safety-comment-for-type-assertion']],
};
