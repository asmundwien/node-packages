import { snapshotRulesOptions } from "./snapshot-option-rules.ts";
import { typescriptTestRulesOptions } from "./typescript-test-option-rules.ts";
import { vitestRulesOptions } from "./vitest-option-rules.ts";

export const vitestRuleOptions = {
  vitest: vitestRulesOptions,
  "vitest/snapshots": snapshotRulesOptions,
  "vitest/typescript": typescriptTestRulesOptions,
} as const;
