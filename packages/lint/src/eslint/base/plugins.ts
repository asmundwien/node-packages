import plugin from "@stylistic/eslint-plugin";
import { importX } from "eslint-plugin-import-x";
import regexp from "eslint-plugin-regexp";
import eslintPluginUnicorn from "eslint-plugin-unicorn";

export const basePlugins = {
  "@stylistic": plugin,
  "import-x": importX,
  regexp,
  unicorn: eslintPluginUnicorn,
};
