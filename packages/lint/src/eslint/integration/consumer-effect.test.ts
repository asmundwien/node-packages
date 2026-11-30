import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { setup } from '../index.ts';

import { lintConsumer } from './consumer-fixtures.ts';


const matchingSource = 'declare const kind: string;\ndeclare const condition: boolean;\n\nexport const chosen = kind === "a" ? 1 : kind === "b" ? 2 : condition ? 3 : 4;\n';

const effectRuleCases = [
  {
    code: matchingSource,
    hasEffect: false,
    ruleId: 'local-effect/prefer-effect-match',
    shouldReport: false,
    title: 'effect matching policy stays disabled without opt-in',
  },
  {
    code: matchingSource,
    hasEffect: true,
    ruleId: 'local-effect/prefer-effect-match',
    shouldReport: true,
    title: 'effect matching policy reports a literal prefix before an unrelated fallback',
  },
];

describe(setup, () => {
  test('effect construction policy applies only to opted-in consumers', async () => {
    const source = 'export const ready = { _tag: "Ready" };';
    const accepted = await lintConsumer(source);
    const rejected = await lintConsumer(source, true);

    assert.ok(accepted.every(message => !(message.ruleId?.startsWith('local-effect/') ?? false)));
    assert.ok(rejected.some(message => message.ruleId === 'local-effect/no-manual-tagged-construction'));
  });

  test.each(effectRuleCases)('$title', async ({ code, hasEffect, ruleId, shouldReport }) => {
    const messages = await lintConsumer(code, hasEffect);

    assert.equal(messages.some(message => message.ruleId === ruleId), shouldReport);
  });
});
