import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { createColocatedUnitTestsRule } from "./create-colocated-unit-tests-rule.ts";

import type { TSESLint } from "@typescript-eslint/utils";
import type { ESLint } from "eslint";

const extensions = ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"];
const sourceFilename = "invoice.ts";
const testFilename = "invoice.test.ts";
const linter = new Linter({ cwd: "/project" });

const sourceFiles = new Map([
  ["/project/invoice.ts", "/project/canonical/invoice.ts"],
  ["/project/invoice.test.ts", "/project/invoice.test.ts"],
  ["/project/invoice.spec.ts", "/project/invoice.spec.ts"],
  ...["test", "tests", "__tests__"].map((name): [string, string] => {
    const filename = `/project/${name}/invoice.ts`;

    return [filename, filename];
  }),
  ...extensions.map((extension): [string, string] => {
    const filename = `/project/source-${extension}.${extension}`;

    return [filename, filename];
  }),
]);

const resolvedPaths = new Map([
  ["./invoice.ts", "/project/canonical/invoice.ts"],
  ["./invoice.js", "/project/canonical/invoice.ts"],
  ["@alias/companion", "/project/canonical/invoice.ts"],
  ["@workspace/companion", "/project/canonical/invoice.ts"],
  ["./other.ts", "/project/other.ts"],
  ["./nested/invoice.ts", "/project/nested/invoice.ts"],
  ["@alias/other", "/project/other.ts"],
  ["@workspace/other", "/project/workspace/other/index.ts"],
  ["@alias/test", "/project/invoice.test.ts"],
  ["@alias/tests", "/project/tests/invoice.ts"],
  ["external", "/project/node_modules/external/index.js"],
  ...extensions.map((extension): [string, string] => {
    const filename = `source-${extension}.${extension}`;

    return [`./${filename}`, `/project/${filename}`];
  }),
]);

const plugin: TSESLint.FlatConfig.Plugin = {
  rules: {
    "require-colocated-unit-tests": createColocatedUnitTestsRule({
      resolveImport(source) {
        return resolvedPaths.get(source);
      },
      sourceFile(filename) {
        return sourceFiles.get(filename);
      },
    }),
  },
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

const productionImports = [
  'import "SOURCE";',
  'import type { Invoice } from "SOURCE";',
  'export * from "SOURCE";',
  'export { invoice } from "SOURCE";',
  'export type { Invoice } from "SOURCE";',
  'import("SOURCE");',
  'type Invoice = import("SOURCE").Invoice;',
  'import invoice = require("SOURCE");',
];

const extensionCases = [
  ...extensions.map((extension) => `source-${extension}.test.ts`),
  ...extensions.flatMap((extension) => (extension === "ts" ? [] : `source-ts.test.${extension}`)),
];

const resolutionCases = [
  { expected: [], source: "./invoice.ts" },
  { expected: [], source: "./invoice.js" },
  { expected: [], source: "@alias/companion" },
  { expected: [], source: "@workspace/companion" },
  { expected: ["companionImport"], source: "./other.ts" },
  { expected: ["companionImport"], source: "./nested/invoice.ts" },
  { expected: ["companionImport"], source: "@alias/other" },
  { expected: ["companionImport"], source: "@workspace/other" },
  { expected: ["testImport"], source: "@alias/test" },
  { expected: ["testImport"], source: "@alias/tests" },
  { expected: [], source: "external" },
  { expected: [], source: "node:fs" },
];

function messages(filename: string, code = "export {};") {
  return linter.verify(code, config, { filename: `/project/${filename}` }).map((message) => message.messageId);
}

const rejectedFilenames = [
  ...invalidFilenames.map((filename) => ({ filename, messageId: "colocate" })),
  ...["test", "tests", "__tests__"].flatMap((name) => {
    return [
      { filename: `${name}/invoice.test.ts`, messageId: "testDirectory" },
      { filename: `${name}/invoice.ts`, messageId: "testDirectory" },
    ];
  }),
];

const computedImports = ["import(source);", "import(`./invoice.ts`);", 'import("./" + name);'];

describe("colocated unit tests", () => {
  test.each(extensionCases)("accepts extension pairing %s", (filename) => {
    const sourceExtension = filename.slice("source-".length, filename.indexOf(".test."));

    expect(messages(filename, `import "./source-${sourceExtension}.${sourceExtension}";`)).toStrictEqual([]);
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual([]);
  });

  test.each(rejectedFilenames)("rejects invalid filename $filename", ({ filename, messageId }) => {
    expect(messages(filename)).toStrictEqual([messageId]);
  });

  test.each(frameworkCases)("rejects test framework usage outside a test: %s", (code) => {
    expect(messages(sourceFilename, code)).toStrictEqual(["testFramework"]);
  });

  test.each(testImports)("rejects test imports from both tests and source: %s", (code) => {
    expect(messages(testFilename, code)).toStrictEqual(["testImport"]);
    expect(messages(sourceFilename, code)).toStrictEqual(["testImport"]);
  });

  test("allows production imports and locally bound functions named test", () => {
    expect(messages(testFilename, `import { rule } from "./${sourceFilename}";`)).toStrictEqual([]);
    expect(messages(testFilename, 'import { test } from "vitest";')).toStrictEqual([]);
    expect(messages(sourceFilename, "function test() {} test();")).toStrictEqual([]);
    expect(messages(sourceFilename)).toStrictEqual([]);
  });

  test.each(productionImports)("checks resolved companion boundaries for %s", (code) => {
    expect(messages(testFilename, code.replace("SOURCE", "./invoice.ts"))).toStrictEqual([]);
    expect(messages(testFilename, code.replace("SOURCE", "@alias/other"))).toStrictEqual(["companionImport"]);
    expect(messages(testFilename, code.replace("SOURCE", "@alias/test"))).toStrictEqual(["testImport"]);
    expect(messages(sourceFilename, code.replace("SOURCE", "@alias/other"))).toStrictEqual([]);
    expect(messages(sourceFilename, code.replace("SOURCE", "@alias/test"))).toStrictEqual(["testImport"]);
  });

  test.each(resolutionCases)("checks resolved source $source", ({ source, expected }) => {
    expect(messages(testFilename, `import "${source}";`)).toStrictEqual(expected);
  });

  test.each(computedImports)("rejects computed imports: %s", (code) => {
    expect(messages(testFilename, code)).toStrictEqual(["computedImport"]);
    expect(messages(sourceFilename, code)).toStrictEqual([]);
  });

  test.each(["vitest.config.ts", "vitest.workspace.mts"])("allows framework configuration in %s", (filename) => {
    expect(messages(filename, 'import { defineConfig } from "vitest/config";')).toStrictEqual([]);
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual(["testFramework"]);
  });
});
