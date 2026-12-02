import { localRulesOptions } from './local-option-rules.ts';

import type { Linter } from 'eslint';

export const localRules = {
  // [standardization] Match a single public operation to its filename so agents can locate the owning implementation deterministically.
  'local/filename-matches-export': ['error', ...localRulesOptions['local/filename-matches-export']],
  // [enforcement-integrity] Reject assertion chains that manufacture a type through an intermediate unchecked contract.
  'local/no-chained-type-assertions': ['error', ...localRulesOptions['local/no-chained-type-assertions']],
  // [standardization] Construct optional fields explicitly rather than hiding omission in a conditional empty-object spread.
  'local/no-conditional-empty-object-spread': ['error', ...localRulesOptions['local/no-conditional-empty-object-spread']],
  // [architectural-prevention] Pass doubles through explicit dependencies instead of replacing Vitest or Jest modules.
  'local/no-module-mocking': ['error', ...localRulesOptions['local/no-module-mocking']],
  // [correctness] Call typed functions directly instead of bypassing their call contracts through Reflect.apply.
  'local/no-reflect-apply': ['error', ...localRulesOptions['local/no-reflect-apply']],
  // [correctness] Use typed property access or boundary parsing instead of unchecked Reflect.get calls.
  'local/no-reflect-get': ['error', ...localRulesOptions['local/no-reflect-get']],
  // [architectural-prevention] Parse boundary values instead of ad hoc runtime typeof narrowing; existence probes remain valid.
  'local/no-runtime-typeof': ['error', ...localRulesOptions['local/no-runtime-typeof']],
  // [standardization] Name owned symbols for their domain meaning rather than including the word shape.
  'local/no-shape-in-symbol-names': ['error', ...localRulesOptions['local/no-shape-in-symbol-names']],
  // [standardization] Export local declarations at their definitions so visibility changes do not require a separate export list edit.
  'local/prefer-direct-named-exports': ['error', ...localRulesOptions['local/prefer-direct-named-exports']],
  // [standardization] Place unit tests beside their source while integration and E2E roots retain cross-module scenarios.
  'local/require-colocated-unit-tests': ['error', ...localRulesOptions['local/require-colocated-unit-tests']],
  // [standardization] Separate declarations and control flow with blank lines while retaining compact bindings and overloads.
  'local/require-readable-spacing': ['error', ...localRulesOptions['local/require-readable-spacing']],
  // [enforcement-integrity] Require a nearby nonempty SAFETY justification for every non-const type assertion.
  'local/require-safety-comment-for-type-assertion': ['error', ...localRulesOptions['local/require-safety-comment-for-type-assertion']],
} satisfies Linter.RulesRecord;
