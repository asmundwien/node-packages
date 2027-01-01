import { localPlugin } from "./plugin/index.ts";
import { localRules } from "./syntax/index.ts";
import { typedLocalRules } from "./type-safety/index.ts";

import type { Linter } from "eslint";

export const local: Linter.Config[] = [
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    name: "@asmundwien/lint/local",
    plugins: { local: localPlugin },
    rules: localRules,
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    name: "@asmundwien/lint/local/typescript",
    rules: typedLocalRules,
  },
];

export { localRulesOptions } from "./local-option-rules.ts";
