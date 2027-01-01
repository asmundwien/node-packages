import { Linter } from "eslint";
import { describe, expect, test } from "vitest";

import { eslintConfig } from "./index.ts";

const scriptFiles = ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"];

const acceptedDeclarations = [
  "export default [];",
  "export default defineConfig(setup({ runtime: 'node', tsconfigRootDir: import.meta.dirname }));",
  "const files = ['src/index.ts']; const config = [{ files, rules: { eqeqeq: 'error' } }]; export default config;",
  "const config = [{ rules: { ...options, 'id-length': ['error', { ...baseline, min: 2 }] } }]; export default [...config];",
  "const limits = [-1, +2, 0]; export default [{ settings: { limits } }];",
  "import { setup } from '@asmundwien/lint'; import { defineConfig } from 'eslint/config'; export default defineConfig(setup({ runtime: 'node', tsconfigRootDir: import.meta.dirname }));",
];

const rejectedLogic = [
  "const files = visitors.map(file => file);",
  "function callback() {}",
  "const files = visitors.filter(predicate);",
  "if (enabled) { defineConfig([]); }",
  "config.files = [];",
  "const count = +input;",
  "const shapeOptions = {};",
  "const config = { ...(enabled ? options : {}) };",
];

const linter = new Linter();

const syntaxConfigs: Linter.Config[] = [
  { files: scriptFiles, languageOptions: { sourceType: "module" } },
  ...eslintConfig,
];

function syntaxDiagnostics(code: string, filename: string) {
  return linter.verify(code, syntaxConfigs, { filename }).map(({ ruleId }) => ruleId);
}

describe("declarative ESLint configuration", () => {
  test.each(acceptedDeclarations)("accepts %s", (code) => {
    expect(syntaxDiagnostics(code, "eslint.config.mjs")).toStrictEqual([]);
  });

  test.each(rejectedLogic)("rejects %s", (code) => {
    const diagnostics = syntaxDiagnostics(code, "eslint.config.mjs");

    expect(new Set(diagnostics)).toStrictEqual(new Set(["no-restricted-syntax"]));
  });

  test("enforces the root eslint.config.mjs entry point", () => {
    expect(syntaxDiagnostics("const files = values.map(mapper);", "eslint.config.mjs")).toStrictEqual([
      "no-restricted-syntax",
    ]);
  });

  test.each(["eslint.config.js", "tools/eslint.config.mjs", "src/index.ts", "vitest.config.mjs"])(
    "does not restrict computations in %s",
    (filename) => {
      expect(syntaxDiagnostics("const files = values.map(value => value);", filename)).toStrictEqual([]);
    },
  );
});
