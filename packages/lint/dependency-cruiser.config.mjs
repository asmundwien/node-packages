import { architecture } from "@asmundwien/architecture";

const config = architecture()
  .module("eslint", (eslint) => eslint.privateModule("node").privateModule("react").privateModule("typescript"))
  .build();

export default {
  ...config,
  options: {
    ...config.options,
    // Compiler fixtures are TypeScript test inputs, not executable source modules.
    exclude: "^src/eslint/local/test/fixtures/",
  },
};
