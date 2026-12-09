import { ruleOptions, setup } from "@asmundwien/lint/eslint";

export default [
  ...setup({ runtime: "node", tsconfigRootDir: import.meta.dirname }),
  {
    // [layer] Configure the native dependency-cruiser entry point; covers its exported configuration, not general source files.
    files: ["dependency-cruiser.config.ts"],
    name: "architecture/native-config-export",
    rules: {
      // [standardization] Off (compatibility): dependency-cruiser's native loader consumes a default configuration export.
      "import-x/no-default-export": "off",
    },
  },
  {
    // [layer] Own builder state and the compiler's rule buffer; excludes selectors and test fixtures.
    files: ["src/index.ts", "src/dependency-cruiser/index.ts"],
    name: "architecture/owned-state",
    rules: {
      // [correctness] Off (scope): These modules mutate their private declarations and rule arrays; their compiler inputs remain readonly.
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
    },
  },
  {
    // [layer] Adapt dependency-cruiser's typed API in fixture runners; excludes production code.
    files: ["src/test/index.ts", "src/dependency-cruiser/index.test.ts"],
    name: "architecture/cruise-fixtures",
    rules: {
      // [standardization] Off (compatibility): Fixture maps use literal source paths as keys; ordinary identifiers retain baseline naming checks.
      "@typescript-eslint/naming-convention": [
        "error",
        ...ruleOptions.typescript["@typescript-eslint/naming-convention"],
        { format: [], modifiers: ["requiresQuotes"], selector: "objectLiteralProperty" },
      ],
      // [correctness] Off (compatibility): Upstream configuration and result interfaces are mutable; fixture runners only read them.
      "@typescript-eslint/prefer-readonly-parameter-types": [
        "error",
        {
          ...ruleOptions.typescript["@typescript-eslint/prefer-readonly-parameter-types"][0],
          allow: ["IConfiguration", "ICruiseResult"],
        },
      ],
      // [architectural-prevention] Off (compatibility): The native API returns a result-or-string union; fixture runners reject string reporters at that boundary.
      "local/no-runtime-typeof": "off",
    },
  },
];
