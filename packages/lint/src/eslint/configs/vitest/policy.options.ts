import { snapshotRulesOptions } from './snapshot.options.ts';
import { typescriptTestRulesOptions } from './typescript-test.options.ts';
import { vitestRulesOptions } from './vitest.options.ts';

export const vitestRuleOptions = {
  vitest: vitestRulesOptions,
  'vitest/snapshots': snapshotRulesOptions,
  'vitest/typescript': typescriptTestRulesOptions,
} as const;
