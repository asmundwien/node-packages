import { localRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const localRules = {
  // [standardization] Match a single public operation to its filename so agents can locate the owning implementation deterministically.
  "local/filename-matches-export": ["error", ...localRulesOptions["local/filename-matches-export"]],

  // [enforcement-integrity] Reject assertion chains that manufacture a type through an intermediate unchecked contract.
  "local/no-chained-type-assertions": ["error", ...localRulesOptions["local/no-chained-type-assertions"]],

  // [architectural-prevention] Pass doubles through explicit dependencies instead of replacing Vitest or Jest modules.
  "local/no-module-mocking": ["error", ...localRulesOptions["local/no-module-mocking"]],

  // [correctness] Call typed functions directly instead of bypassing their call contracts through Reflect.apply.
  "local/no-reflect-apply": ["error", ...localRulesOptions["local/no-reflect-apply"]],

  // [correctness] Use typed property access or boundary parsing instead of unchecked Reflect.get calls.
  "local/no-reflect-get": ["error", ...localRulesOptions["local/no-reflect-get"]],

  // [architectural-prevention] Parse boundary values instead of ad hoc runtime typeof narrowing; existence probes remain valid.
  "local/no-runtime-typeof": ["error", ...localRulesOptions["local/no-runtime-typeof"]],

  // [standardization] Export local declarations at their definitions so visibility changes do not require a separate export list edit.
  "local/prefer-direct-named-exports": ["error", ...localRulesOptions["local/prefer-direct-named-exports"]],

  // [standardization] Require tests to use the .test suffix beside their source file.
  "local/require-colocated-unit-tests": ["error", ...localRulesOptions["local/require-colocated-unit-tests"]],

  // [enforcement-integrity] Require a nearby nonempty SAFETY justification for every non-const type assertion.
  "local/require-safety-comment-for-type-assertion": [
    "error",
    ...localRulesOptions["local/require-safety-comment-for-type-assertion"],
  ],
} satisfies Linter.RulesRecord;

export { localRulesOptions } from "./options.ts";
