import path from "node:path";

import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { localPlugin } from "./index.ts";

const linter = new Linter();

const syntaxConfig: Linter.Config = {
  files: ["**/*.ts"],
  languageOptions: { parser },
  plugins: { independent: localPlugin },
  rules: { "independent/no-runtime-typeof": "warn" },
};

const typedConfig: Linter.Config = {
  files: ["**/*.ts"],
  languageOptions: {
    parser,
    parserOptions: {
      projectService: { allowDefaultProject: ["consumer.ts"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
  plugins: { independent: localPlugin },
  rules: { "independent/no-array-filter-map": "error" },
};

const filename = path.join(import.meta.dirname, "consumer.ts");

const importedValues =
  'import type { StringTuple } from "./rules/fixtures/contracts.ts"; declare const values: StringTuple;';

const typedCases = [
  {
    code: `${importedValues} values.filter(Boolean).map(value => value.toUpperCase());`,
    messages: [{ messageId: "arrayFilterMap", ruleId: "independent/no-array-filter-map", severity: 2 }],
    name: "reports compiler-backed diagnostics with imported fixture types",
  },
  {
    code: `${importedValues} values.map(value => value.toUpperCase());`,
    messages: [],
    name: "accepts a single array pass with imported fixture types",
  },
];

describe("independent local plugin", () => {
  test("reports syntax diagnostics under a consumer-selected namespace and severity without changing source", () => {
    const code = "const kind = typeof input;";
    const result = linter.verifyAndFix(code, syntaxConfig, { filename });

    expect(result).toMatchObject({
      fixed: false,
      messages: [{ messageId: "runtimeTypeof", ruleId: "independent/no-runtime-typeof", severity: 1 }],
      output: code,
    });
  });

  test("accepts existence probes", () => {
    expect(linter.verify('const missing = typeof input === "undefined";', syntaxConfig, { filename })).toStrictEqual(
      [],
    );
  });

  test("accepts consumer-selected rule options", () => {
    const config: Linter.Config = {
      ...syntaxConfig,
      rules: { "independent/no-runtime-typeof": ["error", { allowInTypeGuards: true }] },
    };

    const code = 'function isString(value: unknown): value is string { return typeof value === "string"; }';

    expect(linter.verify(code, config, { filename })).toStrictEqual([]);

    expect(linter.verify(code, syntaxConfig, { filename })).toMatchObject([
      { messageId: "runtimeTypeof", ruleId: "independent/no-runtime-typeof", severity: 1 },
    ]);
  });

  test.each(typedCases)("$name", ({ code, messages }) => {
    expect(linter.verify(code, typedConfig, { filename })).toMatchObject(messages);
  });

  test("requires compiler services when a consumer enables a typed rule", () => {
    const config: Linter.Config = {
      ...syntaxConfig,
      rules: { "independent/no-array-filter-map": "error" },
    };

    expect(() => linter.verify("const values = [];", config, { filename })).toThrow("requires type information");
  });
});
