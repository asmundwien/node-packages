import { defineConfig } from "eslint/config";

import { defaultExportsRules } from "./rules.ts";

import type { Linter } from "eslint";

export const defaultExports: Linter.Config[] = defineConfig({
  files: ["eslint.config.mjs", "prettier.config.mjs", "vitest.config.mjs"],
  name: "@asmundwien/lint/framework-hardening/default-exports",
  rules: defaultExportsRules,
});

export { defaultExportsRulesOptions } from "./options.ts";

export { defaultExportsRules } from "./rules.ts";
