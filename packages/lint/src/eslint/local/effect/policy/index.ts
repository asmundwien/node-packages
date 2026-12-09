import { effectRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const effectRules = {
  // [correctness] Construct tagged values through their owning constructors rather than writing literal _tag objects.
  "local-effect/no-manual-tagged-construction": [
    "error",
    ...effectRulesOptions["local-effect/no-manual-tagged-construction"],
  ],

  // [standardization] Express repeated literal branching through Effect Match rather than chained ternaries over the same value.
  "local-effect/prefer-effect-match": ["error", ...effectRulesOptions["local-effect/prefer-effect-match"]],

  "no-restricted-syntax": ["error", ...effectRulesOptions["no-restricted-syntax"]],
} satisfies Linter.RulesRecord;

export {
  effectRulesOptions,
  effectRunnerTestSuffixRulesOptions,
  effectTestRulesOptions,
  effectTestSuffixRulesOptions,
} from "./options.ts";
