import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { effect } from "./index.ts";

const constructorImport = 'import { makeIssueService } from "../issue-service.ts";';

const constructorCases = [
  ...[
    "src/runtime.ts",
    "src/tests/helper.ts",
    "src/test/helper.ts",
    "src/__tests__/helper.ts",
    "src/value.test-helper.ts",
    "src/value.specification.ts",
    "src/value.test.ts.bak.ts",
  ].map((filename) => ({ code: constructorImport, count: 1, filename })),
  ...["test", "spec"].flatMap((suffix) => {
    return ["js", "jsx", "mjs", "cjs", "ts", "tsx", "mts", "cts"].map((extension) => {
      return {
        code: constructorImport,
        count: suffix === "test" ? 0 : 1,
        filename: `src/value.${suffix}.${extension}`,
      };
    });
  }),
  ...[
    'import { makeIssueService } from "../../src/eslint/local/effect/rules/issue-service.ts";',
    'import { makeIssueService as createIssueService } from "../issue-service.ts";',
    'import { "makeIssueService" as createIssueService } from "./issue-service.ts";',
    'import type { makeIssueService } from "../issue-service.ts";',
    'import { type makeIssueService } from "../issue-service.ts";',
  ].map((code) => ({ code, count: 1, filename: "src/runtime.ts" })),
];

describe("Effect constructor import scopes", () => {
  const linter = new Linter();

  const configs: Linter.Config[] = [
    { files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"], languageOptions: { parser } },
    ...effect.map(({ files, ignores, rules }) => {
      const config: Linter.Config = {
        rules:
          rules?.["no-restricted-syntax"] === undefined
            ? {}
            : {
                "no-restricted-syntax": rules["no-restricted-syntax"],
              },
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

  test.each(constructorCases)("checks constructor import in $filename: $code", ({ code, count, filename }) => {
    expect.hasAssertions();

    const messages = linter.verify(code, configs, { filename });

    expect(messages).toHaveLength(count);

    for (const message of messages) {
      expect(message.ruleId).toBe("no-restricted-syntax");
    }
  });
});
