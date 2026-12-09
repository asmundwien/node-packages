import { vitestRulesOptions } from "./rules/index.ts";
import { snapshotRulesOptions } from "./snapshots/index.ts";
import { typescriptTestRulesOptions } from "./typescript-test/index.ts";

export const vitestRuleOptions = {
  vitest: vitestRulesOptions,
  "vitest/snapshots": snapshotRulesOptions,
  "vitest/typescript": typescriptTestRulesOptions,
} as const;
