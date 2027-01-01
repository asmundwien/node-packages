import { randomUUID } from "node:crypto";
import { mkdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { Linter } from "eslint";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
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

const extensionCases = extensions.flatMap((sourceExtension) =>
  extensions.map((testExtension) => `source-${sourceExtension}.test.${testExtension}`),
);

function messages(filename: string, code = "export {};") {
  return linter.verify(code, config, { filename: path.join(directory, filename) }).map((message) => message.messageId);
}

const aliasPaths = {
  "@alias/companion": ["./invoice.ts"],
  "@alias/other": ["./other.ts"],
  "@alias/test": ["./invoice.test.ts"],
  "@alias/tests": ["./tests/invoice.ts"],
};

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
  await writeFile(path.join(directory, "other.ts"), "export {};");
  await writeFile(path.join(directory, "tsconfig.json"), JSON.stringify({ compilerOptions: { paths: aliasPaths } }));
}

async function prepareWorkspacePackages() {
  await mkdir(path.join(directory, "node_modules", "@workspace"), { recursive: true });
  await mkdir(path.join(directory, "workspace", "companion"), { recursive: true });
  await mkdir(path.join(directory, "workspace", "other"));
  await symlink(path.join(directory, "invoice.ts"), path.join(directory, "workspace", "companion", "index.ts"));
  await writeFile(path.join(directory, "workspace", "other", "index.ts"), "export {};");

  await Promise.all(
    ["companion", "other"].map(async (name) => {
      await writeFile(
        path.join(directory, "workspace", name, "package.json"),
        JSON.stringify({ exports: "./index.ts", name: `@workspace/${name}`, type: "module" }),
      );
      await symlink(path.join(directory, "workspace", name), path.join(directory, "node_modules", "@workspace", name));
    }),
  );
}

async function prepareExternalPackage() {
  await mkdir(path.join(directory, "node_modules", "external"), { recursive: true });
  await writeFile(path.join(directory, "node_modules", "external", "index.js"), "export {};");
  await writeFile(
    path.join(directory, "node_modules", "external", "package.json"),
    JSON.stringify({ exports: "./index.js", name: "external", type: "module" }),
  );
}

async function prepareResolution() {
  await prepareSources();
  await Promise.all([prepareWorkspacePackages(), prepareExternalPackage()]);
  config.push({
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver({ project: path.join(directory, "tsconfig.json") })],
    },
  });
}

function checkProductionImport(code: string, source: string, expected: readonly string[]) {
  const imported = code.replace("SOURCE", () => source);

  expect(messages("invoice.test.ts", imported)).toStrictEqual(expected);
  expect(messages("invoice.ts", imported)).toStrictEqual(expected.includes("testImport") ? expected : []);
}

function checkCompanionBoundaries(code: string) {
  for (const source of ["./invoice.ts", "./invoice.js", "@alias/companion", "@workspace/companion"]) {
    expect(
      messages(
        "invoice.test.ts",
        code.replace("SOURCE", () => source),
      ),
    ).toStrictEqual([]);
  }

  for (const source of ["./other.ts", "./nested/invoice.ts", "@alias/other", "@workspace/other"]) {
    checkProductionImport(code, source, ["companionImport"]);
  }

  for (const source of ["@alias/test", "@alias/tests"]) {
    checkProductionImport(code, source, ["testImport"]);
  }

  expect(messages("invoice.test.ts", code.replace("SOURCE", "external"))).toStrictEqual([]);
  expect(messages("invoice.test.ts", code.replace("SOURCE", "node:fs"))).toStrictEqual([]);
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
  beforeAll(prepareResolution);

  afterAll(async () => {
    await rm(directory, { force: true, recursive: true });
  });

  test.each(extensionCases)("accepts extension pairing %s", (filename) => {
    const sourceExtension = filename.slice("source-".length, filename.indexOf(".test."));

    expect(messages(filename, `import "./source-${sourceExtension}.${sourceExtension}";`)).toStrictEqual([]);
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual([]);
  });

  test.each(rejectedFilenames)("rejects invalid filename $filename", ({ filename, messageId }) => {
    expect(messages(filename)).toStrictEqual([messageId]);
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

  test.each(productionImports)("resolves companion boundaries for %s", (code) => {
    expect.hasAssertions();

    checkCompanionBoundaries(code);
  });

  test.each(computedImports)("rejects computed imports: %s", (code) => {
    expect(messages("invoice.test.ts", code)).toStrictEqual(["computedImport"]);
    expect(messages("invoice.ts", code)).toStrictEqual([]);
  });

  test.each(["vitest.config.ts", "vitest.workspace.mts"])("allows framework configuration in %s", (filename) => {
    expect(messages(filename, 'import { defineConfig } from "vitest/config";')).toStrictEqual([]);
    expect(messages(filename, 'test("case", () => {});')).toStrictEqual(["testFramework"]);
  });
});
