import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { vitest } from "./index.ts";

const filesystemModules = ["fs", "fs/promises", "node:fs", "node:fs/promises"];

const filesystemImportForms = [
  'import { readFile } from "SOURCE";',
  'import type { Stats } from "SOURCE";',
  'import "SOURCE";',
  'import("SOURCE");',
  'export { readFile } from "SOURCE";',
  'export * from "SOURCE";',
];

const scopedFilenames = [
  "src/runtime.ts",
  "src/value.test.ts",
  "src/value.spec.tsx",
  "src/tests/helper.ts",
  "src/tests/vitest.config.ts",
  "src/vitest.config.test.ts",
];

const filesystemConfigs: Linter.Config[] = [
  { files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"], languageOptions: { parser } },
  ...vitest.map((config) => {
    return {
      ...config,
      rules:
        config.rules?.["n/no-restricted-import"] === undefined
          ? {}
          : { "n/no-restricted-import": config.rules["n/no-restricted-import"] },
    };
  }),
];

const registrationConfigs: Linter.Config[] = [
  { files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"], languageOptions: { parser } },
  ...vitest.map(({ files, ignores, rules }) => {
    const config: Linter.Config = {
      rules:
        rules?.["no-restricted-syntax"] === undefined ? {} : { "no-restricted-syntax": rules["no-restricted-syntax"] },
    };

    if (files !== undefined) {
      config.files = files;
    }

    if (ignores !== undefined) {
      config.ignores = ignores;
    }

    return config;
  }),
];

describe("Vitest configuration", () => {
  describe("Vitest filesystem import restrictions", () => {
    const linter = new Linter();

    test.each(filesystemModules)("rejects filesystem module %s", (source) => {
      const code = `import { readFile } from "${source}";`;

      expect(
        linter.verify(code, filesystemConfigs, { filename: "src/value.test.ts" }).map(({ ruleId }) => ruleId),
      ).toStrictEqual(["n/no-restricted-import"]);
    });

    test.each(filesystemImportForms)("rejects filesystem import form %s", (form) => {
      const code = form.replace("SOURCE", "node:fs");

      expect(
        linter.verify(code, filesystemConfigs, { filename: "src/value.test.ts" }).map(({ ruleId }) => ruleId),
      ).toStrictEqual(["n/no-restricted-import"]);
    });

    test("permits filesystem imports outside test scope", () => {
      expect(
        linter.verify('import { readFile } from "node:fs";', filesystemConfigs, { filename: "src/value.ts" }),
      ).toStrictEqual([]);
    });

    test("permits companion imports, other builtins and literal fixture text", () => {
      const code =
        'import { value } from "./value.ts"; import { basename } from "node:path"; const input = "./fixtures/input.json";';

      expect(linter.verify(code, filesystemConfigs, { filename: "src/value.test.ts" })).toStrictEqual([]);
    });
  });

  describe("Vitest conditional-registration scopes", () => {
    const linter = new Linter();

    test.each(scopedFilenames)("checks %s", (filename) => {
      const messages = linter.verify('if (condition) test("case", callback);', registrationConfigs, { filename });

      expect(messages.map(({ ruleId }) => ruleId)).toStrictEqual(
        filename === "src/value.test.ts" ? ["no-restricted-syntax"] : [],
      );
    });
  });
});
