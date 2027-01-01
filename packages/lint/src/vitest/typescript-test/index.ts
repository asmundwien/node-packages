import { typescriptTestRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const typescriptTestRules = {
  // [standardization] Off (scope): Typed tests keep literal inputs, expected results and boundary values beside assertions rather than naming every numeric fixture.
  "@typescript-eslint/no-magic-numbers": ["off", ...typescriptTestRulesOptions["@typescript-eslint/no-magic-numbers"]],

  // [correctness] Off (covered): With type-aware linting, vitest/unbound-method replaces this check while permitting method inspection in non-throw matchers and vi.mocked without invoking the method.
  "@typescript-eslint/unbound-method": ["off", ...typescriptTestRulesOptions["@typescript-eslint/unbound-method"]],

  // [standardization] Use the tested function or class symbol as its suite title so generated names track API renames instead of retaining stale prose.
  "vitest/prefer-describe-function-title": [
    "error",
    ...typescriptTestRulesOptions["vitest/prefer-describe-function-title"],
  ],

  // [standardization] Use vi.mocked for typed doubles instead of assertions that manufacture a Mock signature outside the selected Vitest API.
  "vitest/prefer-vi-mocked": ["error", ...typescriptTestRulesOptions["vitest/prefer-vi-mocked"]],

  // [standardization] Give vi.fn an explicit dependency signature; leave importActual and importMock outside this signature convention because they load modules rather than define callable doubles.
  "vitest/require-mock-type-parameters": [
    "error",
    ...typescriptTestRulesOptions["vitest/require-mock-type-parameters"],
  ],

  // [correctness] Preserve receiver checks outside supported matcher inspection, including static methods whose implementations can depend on this.
  "vitest/unbound-method": ["error", ...typescriptTestRulesOptions["vitest/unbound-method"]],
} satisfies Linter.RulesRecord;

export { typescriptTestRulesOptions } from "./options.ts";
