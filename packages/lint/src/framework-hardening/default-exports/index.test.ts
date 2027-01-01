import { Linter } from "eslint";
import { importX } from "eslint-plugin-import-x";
import { describe, expect, test } from "vitest";

import { defaultExports } from "./index.ts";

const frameworkFiles = ["eslint.config.mjs", "prettier.config.mjs", "vitest.config.mjs"];

const sourceFiles = ["src/index.ts", "src/prettier.config.mjs", "eslint.config.js"];

const linter = new Linter();

const configs: Linter.Config[] = [
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    languageOptions: { sourceType: "module" },
    plugins: { "import-x": importX },
    rules: { "import-x/no-default-export": "error" },
  },
  ...defaultExports,
];

describe("framework configuration default exports", () => {
  test.each(frameworkFiles)("accepts %s", (filename) => {
    expect(linter.verify("export default {};", configs, { filename })).toStrictEqual([]);
  });

  test.each(sourceFiles)("rejects default exports in %s", (filename) => {
    const messages = linter.verify("export default {};", configs, { filename });

    expect(messages.map(({ ruleId }) => ruleId)).toStrictEqual(["import-x/no-default-export"]);
  });
});
