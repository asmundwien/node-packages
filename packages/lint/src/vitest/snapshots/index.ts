import { snapshotRulesOptions } from "./options.ts";

import type { Linter } from "eslint";

export const snapshotRules = {
  // [architectural-prevention] Snapshot ceilings of 50 external lines and 20 inline lines are chosen review limits to discourage opaque expected output, not guarantees of useful checks.
  "vitest/no-large-snapshots": ["error", ...snapshotRulesOptions["vitest/no-large-snapshots"]],
} satisfies Linter.RulesRecord;

export { snapshotRulesOptions } from "./options.ts";
