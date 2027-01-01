import { defaultExportsRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const defaultExportsRules = {
  // [standardization] Off (compatibility): ESLint, Prettier, and Vitest configuration entry points may use the default export their loaders require.
  "import-x/no-default-export": ["off", ...defaultExportsRulesOptions["import-x/no-default-export"]],
} satisfies Linter.RulesRecord;
