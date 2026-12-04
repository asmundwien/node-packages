import { describe, expect, test } from 'vitest';

import { ERROR_SEVERITY, materializeRules, PURPOSE, RELAXATION_REASON } from './materialize-rules.ts';

import type { Rationale, RuleDecision, RuleDecisions } from './materialize-rules.ts';
import type { Linter } from 'eslint';

const rationale = {
  explanation: 'Require explicit equality comparisons to avoid coercion mistakes.',
  purposes: [PURPOSE.CORRECTNESS],
} as const satisfies Rationale;

const compositionCases = [
  {
    decision: { ...rationale, kind: 'omit', reason: RELAXATION_REASON.COVERED },
    expected: 'error',
    name: 'omission preserves an earlier enabled rule',
  },
  {
    decision: { ...rationale, configuration: 'off', kind: 'relax', reason: RELAXATION_REASON.COMPATIBILITY },
    expected: 'off',
    name: 'explicit off overrides an earlier enabled rule',
  },
  {
    decision: { ...rationale, configuration: 0, kind: 'relax', reason: RELAXATION_REASON.SCOPE },
    expected: 0,
    name: 'numeric off overrides an earlier enabled rule',
  },
  {
    decision: { ...rationale, configuration: [ERROR_SEVERITY, 'always'], kind: 'enforce' },
    expected: [ERROR_SEVERITY, 'always'],
    name: 'numeric error tuples retain their options',
  },
  {
    decision: { ...rationale, configuration: ['warn', 'all'], kind: 'relax', reason: RELAXATION_REASON.COMPATIBILITY },
    expected: ['warn', 'all'],
    name: 'warning tuples retain their options',
  },
  {
    decision: { ...rationale, configuration: ['off', 10], kind: 'relax', reason: RELAXATION_REASON.SCOPE },
    expected: ['off', 10],
    name: 'off tuples remain explicit disables',
  },
] as const satisfies readonly {
  readonly decision: RuleDecision;
  readonly expected: Readonly<Linter.RuleEntry>;
  readonly name: string;
}[];

describe(materializeRules, () => {
  test.each(compositionCases)('$name', ({ decision, expected }) => {
    expect.hasAssertions();

    const earlierRules = materializeRules({ eqeqeq: { ...rationale, configuration: 'error', kind: 'enforce' } });
    const laterRules = materializeRules({ eqeqeq: decision });

    expect({ ...earlierRules, ...laterRules }).toStrictEqual({ eqeqeq: expected });
  });

  test('changed error options retain their identity without mutating caller data', () => {
    expect.hasAssertions();

    const options = Object.freeze({ null: 'ignore' });
    const config = Object.freeze(['error', 'always', options] as const);

    const decisions = Object.freeze({
      curly: Object.freeze({ ...rationale, kind: 'omit', reason: RELAXATION_REASON.COVERED } as const),
      eqeqeq: Object.freeze({
        ...rationale,
        configuration: config,
        kind: 'relax',
        reason: RELAXATION_REASON.COMPATIBILITY,
      } as const),
    }) satisfies RuleDecisions;

    const before = structuredClone(decisions);

    const earlierRules = materializeRules({
      eqeqeq: { ...rationale, configuration: ['error', 'smart'], kind: 'enforce' },
    });

    const rules = materializeRules(decisions);

    expect(decisions).toStrictEqual(before);
    expect({ ...earlierRules, ...rules }).toStrictEqual({ eqeqeq: ['error', 'always', { null: 'ignore' }] });
    expect(rules.eqeqeq).toBe(config);
  });
});
