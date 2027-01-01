import { defineConfig } from "eslint/config";

import { eslintConfigRules } from "./rules.ts";

import type { Linter } from "eslint";

export const eslintConfig: Linter.Config[] = defineConfig({
  files: ["eslint.config.mjs"],
  name: "@asmundwien/lint/framework-hardening/eslint-config",
  rules: eslintConfigRules,
});

export { eslintConfigRulesOptions } from "./options.ts";

export { eslintConfigRules } from "./rules.ts";
