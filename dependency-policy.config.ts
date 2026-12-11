import { projectPolicy } from "@asmundwien/dependency-policy";

const policy = await projectPolicy({ root: import.meta.dirname })
  .package("packages/dependency-policy")
  .package("packages/lint")
  .package("packages/formatting")
  .build();

// RuleTester consumers cover these fixtures, whose deliberately invalid imports must stay outside the checked graph.
export default {
  ...policy,
  options: {
    ...policy.options,
    exclude: "^packages/lint/src/eslint/local/test/fixtures/",
  },
};
