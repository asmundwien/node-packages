import { materializeRules } from '../../configuration/materialize-rules.ts';

import { localRulesOptions } from './local.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const localRules = materializeRules({
  'local/filename-matches-export': {
    configuration: ['error', ...localRulesOptions['local/filename-matches-export']],
    explanation: 'Match a single public operation to its filename so agents can locate the owning implementation.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'local/no-chained-type-assertions': {
    configuration: ['error', ...localRulesOptions['local/no-chained-type-assertions']],
    explanation: 'Reject assertion chains that manufacture a type through an intermediate unchecked contract.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  'local/no-module-mocking': {
    configuration: ['error', ...localRulesOptions['local/no-module-mocking']],
    explanation: 'Pass doubles through explicit dependencies instead of replacing Vitest or Jest modules.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'local/no-reflect-apply': {
    configuration: ['error', ...localRulesOptions['local/no-reflect-apply']],
    explanation: 'Call typed functions directly instead of bypassing their call contracts through Reflect.apply.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-reflect-get': {
    configuration: ['error', ...localRulesOptions['local/no-reflect-get']],
    explanation: 'Use typed property access or boundary parsing instead of unchecked Reflect.get calls.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-runtime-typeof': {
    configuration: ['error', ...localRulesOptions['local/no-runtime-typeof']],
    explanation: 'Parse boundary values instead of ad hoc runtime typeof narrowing; existence probes remain valid.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'local/prefer-direct-named-exports': {
    configuration: ['error', ...localRulesOptions['local/prefer-direct-named-exports']],
    explanation:
      'Export local declarations at their definitions so visibility changes need no separate export list edit.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'local/require-colocated-unit-tests': {
    configuration: ['error', ...localRulesOptions['local/require-colocated-unit-tests']],
    explanation: 'Place unit tests beside their source while integration and E2E roots retain cross-module scenarios.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'local/require-safety-comment-for-type-assertion': {
    configuration: ['error', ...localRulesOptions['local/require-safety-comment-for-type-assertion']],
    explanation:
      'Require a nearby nonempty SAFETY justification for every non-const assertion. The rule checks presence, not the truth of the safety claim.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
} satisfies RuleDecisions);
