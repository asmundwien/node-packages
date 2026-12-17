import { setup } from "@asmundwien/lint/eslint";

export default [
  ...setup({
    runtime: "node",
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    files: ["src/prettier.config.mjs"],
    rules: {
      // [standardization] Off (compatibility): This package's published Prettier configuration must default-export its options for Prettier's loader.
      "import-x/no-default-export": "off",
    },
  },
];
