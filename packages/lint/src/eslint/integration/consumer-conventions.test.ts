import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { setup } from '../index.ts';

import { lintConsumer } from './consumer-fixtures.ts';


describe(setup, () => {
  test('consumer policy accepts canonical domains and rejects repeated literal definitions', async () => {
    const accepted = await lintConsumer('export const STATUS = { DONE: "done", TO_DO: "todo" } as const;\n\nexport type Status = (typeof STATUS)[keyof typeof STATUS];\n');
    const rejected = await lintConsumer('export type Status = "todo" | "done";\n');

    assert.deepEqual(accepted, []);
    assert.ok(rejected.some(message => message.ruleId === 'local/require-canonical-string-domain'));
  });

  test('consumer policy keeps ordinary uppercase properties outside domain definitions invalid', async () => {
    const messages = await lintConsumer('export const settings = { INVALID_NAME: "value" };\n');

    assert.ok(messages.some(message => message.ruleId === '@typescript-eslint/naming-convention'));
  });

  test('consumer policy requires local declarations to export directly', async () => {
    const messages = await lintConsumer('const value = 1;\n\nexport { value };\n');

    assert.ok(messages.some(message => message.ruleId === 'local/prefer-direct-named-exports'));
  });

  test('consumer policy matches a single public function to its filename', async () => {
    const messages = await lintConsumer('export function parseInvoice(): number { return 1; }\n');

    assert.ok(messages.some(message => message.ruleId === 'local/filename-matches-export'));
  });
});
