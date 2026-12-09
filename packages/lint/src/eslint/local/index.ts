import { localRegistry } from "./local-registry.ts";
import { localRules } from "./syntax/index.ts";
import { typedLocalRules } from "./type-safety/index.ts";

import type { ESLint, Linter } from "eslint";

export const local: Linter.Config[] = [
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    name: "@asmundwien/lint/local",

    // SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
    plugins: { local: localRegistry as ESLint.Plugin },
    rules: localRules,
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    name: "@asmundwien/lint/local/typescript",
    rules: typedLocalRules,
  },
];

export { localRulesOptions } from "./local-option-rules.ts";

export { resolveVariable } from "./shared/resolve-variable.ts";

export type { ESTree, SourceCode } from "./types.ts";
