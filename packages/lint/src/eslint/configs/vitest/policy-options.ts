import { typescriptTestRulesOptions } from './typescript-test-options.ts';
import { vitestRulesOptions } from './vitest-options.ts';

export const snapshotRulesOptions = {
  'vitest/no-large-snapshots': [{ inlineMaxSize: 20, maxSize: 50 }],
} as const;

export const vitestRuleOptions = {
  vitest: vitestRulesOptions,
  'vitest/snapshots': snapshotRulesOptions,
  'vitest/typescript': typescriptTestRulesOptions,
} as const;
