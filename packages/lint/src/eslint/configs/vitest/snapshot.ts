import { materializeRules } from '../../materialization/index.ts';

import { snapshotRulesOptions } from './policy-options.ts';

import type { RuleDecisions } from '../../materialization/index.ts';

export const snapshotRules = materializeRules({
  'vitest/no-large-snapshots': {
    configuration: ['error', ...snapshotRulesOptions['vitest/no-large-snapshots']],
    explanation:
      'Snapshot ceilings of 50 external lines and 20 inline lines are chosen review limits to discourage opaque expected output, not guarantees of useful checks.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
