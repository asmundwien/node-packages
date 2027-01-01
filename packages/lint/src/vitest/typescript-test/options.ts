export const typescriptTestRulesOptions = {
  "@typescript-eslint/no-magic-numbers": [],
  "@typescript-eslint/unbound-method": [],
  "vitest/prefer-describe-function-title": [],
  "vitest/prefer-vi-mocked": [],
  "vitest/require-mock-type-parameters": [{ checkImportFunctions: false }],
  "vitest/unbound-method": [{ ignoreStatic: false }],
} as const;
