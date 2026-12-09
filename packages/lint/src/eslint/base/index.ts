import { defineConfig } from "eslint/config";

import { coreConventionRules, coreConventionRulesOptions } from "./core-conventions/index.ts";
import { coreSafetyRules, coreSafetyRulesOptions } from "./core-safety/index.ts";
import { frameworkConfigRules } from "./framework-config/index.ts";
import { importRules, importRulesOptions } from "./imports/index.ts";
import { basePlugins } from "./plugins.ts";
import { regexpRules, regexpRulesOptions } from "./regexp/index.ts";
import { spacingRules, spacingRulesOptions } from "./spacing/index.ts";
import { unicornRuleOptions, unicornRules } from "./unicorn/index.ts";

import type { Linter } from "eslint";

export const base: Linter.Config[] = defineConfig(
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    languageOptions: {
      ecmaVersion: "latest",
      parserOptions: { ecmaFeatures: { jsx: true } },
      sourceType: "module",
    },
    linterOptions: {
      // [enforcement-integrity] Keep rule configuration outside source comments so generated code cannot bypass repository lint obligations inline.
      noInlineConfig: true,

      // [enforcement-integrity] Report obsolete disable directives as errors so stale suppression attempts do not remain in reviewed source.
      reportUnusedDisableDirectives: "error",

      // [enforcement-integrity] Report unused inline configurations as errors so ineffective local policy changes cannot masquerade as enforced obligations.
      reportUnusedInlineConfigs: "error",
    },
    name: "@asmundwien/lint/base",
    plugins: basePlugins,
    rules: {
      ...coreConventionRules,
      ...coreSafetyRules,
      ...importRules,
      ...regexpRules,
      ...spacingRules,
      ...unicornRules,
    },
    settings: {
      // [correctness] Configure module analysis separately from resolution so JSX imports receive export and cycle checks.
      "import-x/extensions": [".js", ".jsx", ".mjs", ".cjs"],
    },
  },
  {
    files: [
      "**/eslint.config.{js,mjs,cjs,ts,mts,cts}",
      "**/prettier.config.{js,mjs,cjs,ts,mts,cts}",
      "**/vitest.config.{js,mjs,cjs,ts,mts,cts}",
    ],
    name: "@asmundwien/lint/base/framework-config-exports",
    rules: frameworkConfigRules,
  },
);

export const baseRuleOptions = {
  ...coreConventionRulesOptions,
  ...coreSafetyRulesOptions,
  ...importRulesOptions,
  ...regexpRulesOptions,
  ...spacingRulesOptions,
  ...unicornRuleOptions,
} as const;

export { restrictedProperties, restrictedSyntax } from "./core-safety/index.ts";

export { frameworkConfigRulesOptions } from "./framework-config/index.ts";
