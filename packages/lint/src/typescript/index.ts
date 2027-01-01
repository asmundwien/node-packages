import { defineConfig } from "eslint/config";
import eslintPluginUnicorn from "eslint-plugin-unicorn";
import { parser, plugin } from "typescript-eslint";

import { compilerDelegations } from "./compiler-delegation/index.ts";
import { coreRuleReplacements } from "./core-replacement/index.ts";
import { jsdocPlugin, jsdocRules } from "./jsdoc/index.ts";
import { typeClassConventions } from "./type-class-conventions/index.ts";
import { typeConventions } from "./type-conventions/index.ts";
import { typeSafety } from "./type-safety/index.ts";

export const typescript = defineConfig({
  files: ["**/*.{ts,tsx,mts,cts}"],
  languageOptions: {
    parser,

    // [correctness] Use Project Service to select each file's nearest tsconfig for type-aware rules, matching editor project discovery.
    parserOptions: { projectService: true },
    sourceType: "module",
  },
  name: "@asmundwien/lint/typescript",
  plugins: {
    "@typescript-eslint": plugin,
    jsdoc: jsdocPlugin,
    unicorn: eslintPluginUnicorn,
  },
  rules: {
    ...compilerDelegations,
    ...coreRuleReplacements,
    ...jsdocRules,
    ...typeClassConventions,
    ...typeConventions,
    ...typeSafety,
  },
  settings: {
    "import-x/extensions": [".ts", ".tsx", ".mts", ".cts", ".js", ".jsx", ".mjs", ".cjs"],
  },
});

export { typescriptRuleOptions } from "./typescript-option-rules.ts";
