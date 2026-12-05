import { materializeRules } from '../../configuration/materialize-rules.ts';

import { localRulesOptions } from './local.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const typedLocalRules = materializeRules({
  'local/no-array-filter-map': {
    configuration: ['error', ...localRulesOptions['local/no-array-filter-map']],
    explanation:
      'Use resolved array identities to reject adjacent eager passes without reporting custom fluent interfaces.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'local/no-known-value-widening': {
    configuration: ['error', ...localRulesOptions['local/no-known-value-widening']],
    explanation: 'Preserve concrete value contracts instead of explicitly erasing them into broad types.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-object-parameters': {
    configuration: ['error', ...localRulesOptions['local/no-object-parameters']],
    explanation: 'Require concrete input contracts instead of the broad intrinsic object type.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-reduce-accumulator-copy': {
    configuration: ['error', ...localRulesOptions['local/no-reduce-accumulator-copy']],
    explanation: 'Reject repeated copies of growing accumulators on actual array reductions.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'local/no-unknown-parameters': {
    configuration: ['error', ...localRulesOptions['local/no-unknown-parameters']],
    explanation: 'Keep unknown inputs at predicate boundaries or explicit cause parameters.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'local/no-unknown-returns': {
    configuration: ['error', ...localRulesOptions['local/no-unknown-returns']],
    explanation: 'Return concrete contracts instead of unknown resolved or awaited values.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-unknown-type-aliases': {
    configuration: ['error', ...localRulesOptions['local/no-unknown-type-aliases']],
    explanation: 'Give aliases meaningful contracts instead of resolving them to unknown.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-unsafe-dictionary-type': {
    configuration: ['error', ...localRulesOptions['local/no-unsafe-dictionary-type']],
    explanation: 'Give open dictionary values concrete contracts instead of unchecked or non-specific types.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'local/no-widen-then-assert': {
    configuration: ['error', ...localRulesOptions['local/no-widen-then-assert']],
    explanation: 'Preserve known const-binding types instead of erasing and later asserting their contracts.',
    kind: 'enforce',
    purposes: ['enforcement-integrity'],
  },
  'local/require-canonical-string-domain': {
    configuration: ['error', ...localRulesOptions['local/require-canonical-string-domain']],
    explanation: 'Define finite string domains as canonical const objects with compiler-verified derived types.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
