import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

import { requireColocatedUnitTestsRule } from "./require-colocated-unit-tests.ts";

import type { TSESLint } from "@typescript-eslint/utils";
import type { ESLint } from "eslint";

const extensions = ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"];
const directory = path.join(tmpdir(), `colocated-unit-tests-${randomUUID()}`);
const linter = new Linter({ cwd: directory });

const plugin: TSESLint.FlatConfig.Plugin = {
  rules: { "require-colocated-unit-tests": requireColocatedUnitTestsRule },
};

const config: Linter.Config[] = [
  {
    files: ["**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}"],
    languageOptions: { parser },
    // SAFETY: These cases execute the TypeScript rule with ESLint's native parser and visitor contract.
    plugins: { local: plugin as ESLint.Plugin },
    rules: { "local/require-colocated-unit-tests": "error" },
  },
];

const invalidFilenames = [
  "missing.test.ts",
  "directory.test.ts",
  "nested/source-ts.test.ts",
  "invoice.spec.ts",
  "invoice.test.test.ts",
  "invoice.spec.test.ts",
  "invoice.test.spec.ts",
  "invoice.test.ts.bak.ts",
];

const frameworkCases = [
  'import { test as check } from "vitest";',
  'import * as runner from "vitest";',
  'export { test } from "vitest";',
  'export * from "vitest";',
  'import("vitest");',
  'test("case", () => {});',
  'describe("suite", () => {});',
  'it.skip("case", () => {});',
];

const testImports = [
  'import "./invoice.test.ts";',
  'import "./invoice.spec.ts";',
  'import "./test/helper.ts";',
  'import "./tests/helper.ts";',
  'import "./__tests__/helper.ts";',
  'export * from "./invoice.test.ts";',
  'export { helper } from "./invoice.test.ts";',
  'import("./invoice.test.ts");',
];

const extensionCases = extensions.flatMap((sourceExtension) =>
  extensions.map((testExtension) => `source-${sourceExtension}.test.${testExtension}`),
);

function messages(filename: string, code = "export {};") {
  return linter.verify(code, config, { filename: path.join(directory, filename) }).map((message) => message.messageId);
}

async function prepareSources() {
  await mkdir(directory);
  await Promise.all(
    extensions.map(async (extension) => {
      await writeFile(path.join(directory, `source-${extension}.${extension}`), "export {};");
    }),
  );
  await Promise.all(
    ["test", "tests", "__tests__", "nested"].map(async (name) => {
      await mkdir(path.join(directory, name));
      await writeFile(path.join(directory, name, "invoice.ts"), "export {};");
    }),
  );
  await writeFile(path.join(directory, "invoice.ts"), "export {};");
  await writeFile(path.join(directory, "invoice.test.ts"), "export {};");
  await writeFile(path.join(directory, "invoice.spec.ts"), "export {};");
  await mkdir(path.join(directory, "directory.ts"));
}

describe("colocated unit tests", () => {
  beforeAll(prepareSources);

  afterAll(async () => {
    await rm(directory, { force: true, recursive: true });
  });

  test.each(extensionCases)("accepts extension pairing %s", (filename) => {
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual([]);
  });

  test.each(invalidFilenames)("rejects non-sibling or noncanonical test %s", (filename) => {
    expect(messages(filename)).toStrictEqual(["colocate"]);
  });

  test.each(["test", "tests", "__tests__"])("rejects files inside %s even with a matching source", (name) => {
    expect(messages(`${name}/invoice.test.ts`)).toStrictEqual(["testDirectory"]);
    expect(messages(`${name}/invoice.ts`)).toStrictEqual(["testDirectory"]);
  });

  test.each(frameworkCases)("rejects test framework usage outside a test: %s", (code) => {
    expect(messages("invoice.ts", code)).toStrictEqual(["testFramework"]);
  });

  test.each(testImports)("rejects test imports from both tests and source: %s", (code) => {
    expect(messages("invoice.test.ts", code)).toStrictEqual(["testImport"]);
    expect(messages("invoice.ts", code)).toStrictEqual(["testImport"]);
  });

  test("allows production imports and locally bound functions named test", () => {
    expect(messages("invoice.test.ts", 'import { invoice } from "./invoice.ts";')).toStrictEqual([]);
    expect(messages("invoice.test.ts", 'import { test } from "vitest";')).toStrictEqual([]);
    expect(messages("invoice.ts", "function test() {} test();")).toStrictEqual([]);
    expect(messages("invoice.ts")).toStrictEqual([]);
  });

  test.each(["vitest.config.ts", "vitest.workspace.mts"])("allows framework configuration in %s", (filename) => {
    expect(messages(filename, 'import { defineConfig } from "vitest/config";')).toStrictEqual([]);
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual(["testFramework"]);
  });
});
