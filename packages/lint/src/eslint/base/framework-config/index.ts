import { frameworkConfigRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const frameworkConfigRules = {
  // [standardization] Off (compatibility): ESLint, Prettier, and Vitest configuration entry points may use the default export their loaders require.
  "import-x/no-default-export": ["off", ...frameworkConfigRulesOptions["import-x/no-default-export"]],
} satisfies Linter.RulesRecord;

export { frameworkConfigRulesOptions } from "./options.ts";
