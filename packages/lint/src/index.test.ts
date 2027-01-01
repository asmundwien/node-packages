import path from "node:path";

import { ESLint } from "eslint";
import { describe, expect, expectTypeOf, test } from "vitest";

import { ruleOptions, setup } from "./index.ts";

import type { Linter } from "eslint";

const syntaxRuleIds = [
  "local/filename-matches-export",
  "local/no-chained-type-assertions",
  "local/no-module-mocking",
  "local/no-reflect-apply",
  "local/no-reflect-get",
  "local/no-runtime-typeof",
  "local/prefer-direct-named-exports",
  "local/require-colocated-unit-tests",
  "local/require-safety-comment-for-type-assertion",
];

const typedRuleIds = [
  "local/no-array-filter-map",
  "local/no-known-value-widening",
  "local/no-object-parameters",
  "local/no-reduce-accumulator-copy",
  "local/no-unknown-parameters",
  "local/no-unknown-returns",
  "local/no-unknown-type-aliases",
  "local/no-unsafe-dictionary-type",
  "local/no-widen-then-assert",
  "local/require-canonical-string-domain",
];

const scriptExtensions = ["js", "jsx", "mjs", "cjs"];
const typedExtensions = ["ts", "tsx", "mts", "cts"];

const diagnosticCases = [
  {
    code: "const entries = values.map(value => value);",
    filePath: "eslint.config.mjs",
    messages: [
      { ruleId: "no-restricted-syntax", severity: 2 },
      { ruleId: "no-restricted-syntax", severity: 2 },
    ],
    name: "rejects calculated configuration with a lambda",
  },
  {
    code: "const entries = values.filter(predicate);",
    filePath: "eslint.config.mjs",
    messages: [{ ruleId: "no-restricted-syntax", severity: 2 }],
    name: "rejects calculated configuration with a named callback",
  },
  {
    code: "export default defineConfig(setup({ runtime: 'node', tsconfigRootDir: import.meta.dirname }));",
    filePath: "eslint.config.mjs",
    messages: [],
    name: "accepts declarative configuration composition",
  },
  {
    code: "const kind = typeof input;",
    filePath: "consumer.js",
    messages: [{ messageId: "runtimeTypeof", ruleId: "local/no-runtime-typeof", severity: 2 }],
    name: "reports runtime typeof diagnostics",
  },
  {
    code: 'const missing = typeof input === "undefined";',
    filePath: "consumer.js",
    messages: [],
    name: "accepts existence probes",
  },
  {
    code: "declare const values: readonly string[]; values.filter(Boolean).map(value => value.toUpperCase());",
    filePath: "index.ts",
    messages: [{ messageId: "arrayFilterMap", ruleId: "local/no-array-filter-map", severity: 2 }],
    name: "runs compiler-backed rules",
  },
];

const eslint = new ESLint({
  cwd: import.meta.dirname,
  overrideConfig: setup({ runtime: "generic", tsconfigRootDir: path.resolve(import.meta.dirname, "..") }),
  overrideConfigFile: true,
});

const policyRulePattern = /^(?:local\/|no-restricted-syntax$)/u;

describe("local plugin configuration", () => {
  test.each(scriptExtensions)("enables only syntax rules for .%s files", async (extension) => {
    expect.hasAssertions();

    const config: unknown = await eslint.calculateConfigForFile(`consumer.${extension}`);

    for (const ruleId of syntaxRuleIds) {
      expect(config).toHaveProperty(["rules", ruleId, 0], 2);
    }

    for (const ruleId of typedRuleIds) {
      expect(config).not.toHaveProperty(["rules", ruleId]);
    }
  });

  test.each(typedExtensions)("enables syntax and compiler-backed rules for .%s files", async (extension) => {
    expect.hasAssertions();

    const config: unknown = await eslint.calculateConfigForFile(`consumer.${extension}`);

    for (const ruleId of [...syntaxRuleIds, ...typedRuleIds]) {
      expect(config).toHaveProperty(["rules", ruleId, 0], 2);
    }
  });

  test("does not apply the configuration to unrelated file extensions", async () => {
    await expect(eslint.calculateConfigForFile("consumer.json")).resolves.toBeUndefined();
  });

  test.each(diagnosticCases)("$name through the public configuration", async ({ code, filePath, messages }) => {
    const results = await eslint.lintText(code, { filePath });

    expect(results.flatMap((result) => result.messages.filter(({ fatal }) => fatal === true))).toStrictEqual([]);

    expect(
      results.flatMap((result) => result.messages.filter(({ ruleId }) => policyRulePattern.test(ruleId ?? ""))),
    ).toMatchObject(messages);
  });

  test("preserves public option coverage and inferred readonly tuples", () => {
    expect(ruleOptions.local).toStrictEqual(
      Object.fromEntries([...syntaxRuleIds, ...typedRuleIds].map((ruleId) => [ruleId, []])),
    );

    expectTypeOf(ruleOptions.local["local/no-runtime-typeof"]).toEqualTypeOf<readonly []>();
    expectTypeOf(ruleOptions.local["local/no-array-filter-map"]).toEqualTypeOf<readonly []>();
    expectTypeOf(setup).returns.toEqualTypeOf<Linter.Config[]>();
  });
});
