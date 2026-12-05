import { materializeRules } from '../../configuration/materialize-rules.ts';

import { snapshotRulesOptions } from './snapshot.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const snapshotRules = materializeRules({
  'vitest/no-large-snapshots': {
    configuration: ['error', ...snapshotRulesOptions['vitest/no-large-snapshots']],
    explanation:
      'Snapshot ceilings of 50 external lines and 20 inline lines are chosen review limits to discourage opaque expected output, not guarantees of useful checks.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
} satisfies RuleDecisions);
