import { eslintConfigRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const eslintConfigRules = {
  // [architectural-prevention] Keep ESLint entry points as reviewable declarations; callbacks, calculated file lists, and mutation hide the policy that applies to each file.
  "no-restricted-syntax": ["error", ...eslintConfigRulesOptions["no-restricted-syntax"]],
} satisfies Linter.RulesRecord;
