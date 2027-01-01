import { spacingRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const spacingRules = {
  // [standardization] Omit (covered): @stylistic/lines-around-comment and @stylistic/no-multiple-empty-lines; Prettier owns comment layout and blank-line normalization.

  // [standardization] Separate declarations and control flow while retaining import, binding and overload groups.
  "@stylistic/padding-line-between-statements": [
    "error",
    ...spacingRulesOptions["@stylistic/padding-line-between-statements"],
  ],
} satisfies Linter.RulesRecord;

export { spacingRulesOptions } from "./options.ts";
