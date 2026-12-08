import { setup } from "@asmundwien/lint/eslint";

export default [
  ...setup({ runtime: "node", tsconfigRootDir: import.meta.dirname }),
  {
    // [layer] Configure the native dependency-cruiser entry point; covers its exported configuration, not general source files.
    files: ["src/dependency-cruiser.config.mjs"],
    name: "architecture/native-config-export",
    rules: {
      // [standardization] Off (compatibility): dependency-cruiser's native loader consumes a default configuration export.
      "import-x/no-default-export": "off",
    },
  },
];
