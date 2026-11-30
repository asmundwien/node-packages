import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { setup } from '../index.ts';

import { lintConsumer, lintRepeatedConsumer } from './consumer-fixtures.ts';


const consumerRuleCases = [
  {
    code: 'type Identity<Value> = Value;\n\nexport declare function load(): Identity<Identity<unknown>>;\n',
    hasEffect: false,
    ruleId: 'local/no-unknown-returns',
    shouldReport: true,
    title: 'consumer policy detects unknown returns through repeated generic aliases',
  },
  {
    code: 'declare const input: unknown;\n\nconst { value } = { value: input };\n\nexport const widened: unknown = value;\n',
    hasEffect: false,
    ruleId: 'local/no-known-value-widening',
    shouldReport: false,
    title: 'consumer policy does not treat destructuring containers as extracted type evidence',
  },
];

describe(setup, () => {
  test('consumer policy rejects reflective calls and accepts typed calls', async () => {
    const rejected = await lintConsumer('const invoke = () => 1; Reflect.apply(invoke, undefined, []);');
    const accepted = await lintConsumer('const invoke = () => 1; invoke();');

    assert.ok(rejected.some(message => message.ruleId === 'local/no-reflect-apply'));
    assert.ok(accepted.every(message => message.ruleId !== 'local/no-reflect-apply'));
  });

  test('consumer policy permits fresh reducer mutation and rejects accumulator copies', async () => {
    const accepted = await lintConsumer('export const values = [0, 1].reduce<number[]>((accumulator, item) => {\n  accumulator.push(item);\n\n  return accumulator;\n}, []);\n');
    const rejected = await lintConsumer('export const values = [0, 1].reduce<number[]>((accumulator, item) => [...accumulator, item], []);');

    assert.deepEqual(accepted, []);
    assert.ok(rejected.some(message => message.ruleId === 'local/no-reduce-accumulator-copy'));
  });

  test('consumer policy reports local boundary and collection violations', async () => {
    const messages = await lintConsumer('export function parse(value: unknown): string { return typeof value === "string" ? value : ""; }\nexport const selected = [1, 2].filter(value => value > 0).map(value => value + 1);');

    assert.ok(messages.some(message => message.ruleId === 'local/no-unknown-parameters'));
    assert.ok(messages.some(message => message.ruleId === 'local/no-runtime-typeof'));
    assert.ok(messages.some(message => message.ruleId === 'local/no-array-filter-map'));
  });

  test('consumer policy preserves imported types across single-run reparses', async () => {
    assert.equal(await lintRepeatedConsumer(), '[]\n[]\n');
  });

  test.each(consumerRuleCases)('$title', async ({ code, hasEffect, ruleId, shouldReport }) => {
    const messages = await lintConsumer(code, hasEffect);

    assert.equal(messages.some(message => message.ruleId === ruleId), shouldReport);
  });
});

