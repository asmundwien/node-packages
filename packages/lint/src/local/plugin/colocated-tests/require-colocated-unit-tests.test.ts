import path from "node:path";

import { Linter } from "eslint";
import { createNodeResolver } from "eslint-plugin-import-x";
import { describe, expect, test } from "vitest";

import { requireColocatedUnitTestsRule } from "./require-colocated-unit-tests.ts";

import type { TSESLint } from "@typescript-eslint/utils";
import type { ESLint } from "eslint";

const plugin: TSESLint.FlatConfig.Plugin = {
  rules: { "require-colocated-unit-tests": requireColocatedUnitTestsRule },
};

const linter = new Linter({ cwd: import.meta.dirname });

const config: Linter.Config = {
  files: ["**/*.ts"],
  // SAFETY: ESLint executes this TypeScript rule through its native parser and visitor contract.
  plugins: { local: plugin as ESLint.Plugin },
  rules: { "local/require-colocated-unit-tests": "error" },
  settings: { "import-x/resolver-next": [createNodeResolver({ extensions: [".ts"] })] },
};

const filename = path.join(import.meta.dirname, "require-colocated-unit-tests.test.ts");

describe("colocation filesystem adapter", () => {
  test("accepts its existing source companion through the real resolver", () => {
    expect(linter.verify('import "./require-colocated-unit-tests.ts";', config, { filename })).toStrictEqual([]);
  });

  test("rejects another existing production module through the real resolver", () => {
    expect(
      linter
        .verify('import "../no-runtime-typeof.ts";', config, { filename })
        .map(({ messageId, ruleId }) => ({ messageId, ruleId })),
    ).toStrictEqual([{ messageId: "companionImport", ruleId: "local/require-colocated-unit-tests" }]);
  });
});
