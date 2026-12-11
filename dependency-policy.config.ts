import { projectPolicy } from "@asmundwien/dependency-policy";

// [enforcement-integrity] Register source packages explicitly for one workspace graph; the JSON-only tsconfig package has no executable source dependencies.
const policy = await projectPolicy({ root: import.meta.dirname })
  .package("packages/dependency-policy")
  .package("packages/lint")
  .package("packages/formatting")
  .build();

// [correctness] Omit (scope): Compiler contract fixtures contain deliberately invalid imports and remain covered by their RuleTester consumers.
export default {
  ...policy,
  options: {
    ...policy.options,
    exclude: "^packages/lint/src/eslint/local/test/fixtures/",
  },
};
