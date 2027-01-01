import { Linter } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { vitest } from "./index.ts";

const scopedFilenames = [
  "src/runtime.ts",
  "src/value.test.ts",
  "src/value.spec.tsx",
  "src/tests/helper.ts",
  "src/tests/vitest.config.ts",
  "src/vitest.config.test.ts",
];

describe("Vitest conditional-registration scopes", () => {
  const linter = new Linter();

  const configs: Linter.Config[] = [
    { files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"], languageOptions: { parser } },
    ...vitest.map(({ files, ignores, rules }) => {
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

  test.each(scopedFilenames)("checks %s", (filename) => {
    const messages = linter.verify('if (condition) test("case", callback);', configs, { filename });

    expect(messages.map(({ ruleId }) => ruleId)).toStrictEqual(
      filename === "src/value.test.ts" ? ["no-restricted-syntax"] : [],
    );
  });
});
