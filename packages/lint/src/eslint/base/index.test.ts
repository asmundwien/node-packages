import { Linter } from "eslint";
import { describe, expect, test } from "vitest";

import { base } from "./index.ts";

const frameworkFiles = ["eslint.config.mjs", "prettier.config.mjs", "vitest.config.mjs", "dependency-policy.config.ts"];

const sourceFiles = [
  "src/index.ts",
  "src/config.mjs",
  "src/prettier.ts",
  "src/prettier.config.test.ts",
  "src/custom.config.mjs",
  "src/dependency-policy.config.ts",
  "src/eslint.config.mjs",
  "src/prettier.config.mjs",
  "src/vitest.config.mjs",
  "src/nested/prettier.config.mjs",
  "eslint.config.js",
  "prettier.config.cjs",
  "vitest.config.ts",
  "eslint.config.mts",
  "prettier.config.cts",
];

describe("framework configuration default exports", () => {
  const linter = new Linter();

  const configs: Linter.Config[] = base.map((config) => {
    return {
      ...config,
      rules: { "import-x/no-default-export": config.rules?.["import-x/no-default-export"] ?? "off" },
    };
  });

  test.each(frameworkFiles)("accepts %s", (filename) => {
    const messages = linter.verify("export default {};", configs, { filename });

    expect(messages).toStrictEqual([]);
  });

  test.each(sourceFiles)("rejects default exports in %s", (filename) => {
    const messages = linter.verify("export default {};", configs, { filename });

    expect(messages.map(({ ruleId }) => ruleId)).toStrictEqual(["import-x/no-default-export"]);
  });
});
