import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { setup } from '../index.ts';

import { lintConsumer } from './consumer-fixtures.ts';


describe(setup, () => {
  test('consumer policy requires a safety invariant for single assertions', async () => {
    const rejected = await lintConsumer('declare const value: string; export const identifier = value as string & { readonly __brand: "Identifier" };');
    const accepted = await lintConsumer('declare const value: string;\n// SAFETY: The caller validated the identifier before branding it.\nexport const identifier = value as string & { readonly __brand: "Identifier" };');
    const unrelated = await lintConsumer('declare const value: string; // SAFETY: This comment belongs to the preceding declaration.\nexport const identifier = value as string & { readonly __brand: "Identifier" };');

    assert.ok(rejected.some(message => message.ruleId === 'local/require-safety-comment-for-type-assertion'));
    assert.ok(accepted.every(message => message.ruleId !== 'local/require-safety-comment-for-type-assertion' && message.ruleId !== '@typescript-eslint/no-unsafe-type-assertion'));
    assert.ok(unrelated.some(message => message.ruleId === 'local/require-safety-comment-for-type-assertion'));
  });

  test('consumer policy rejects direct and transparently wrapped assertion chains once', async () => {
    const expressions = [
      '(value as string) as "selected"',
      '((value as string) satisfies string) as "selected"',
      '(value as string)! as "selected"',
    ];

    for (const expression of expressions) {
      const messages = await lintConsumer(`declare const value: "selected" | "other";\n// SAFETY: The caller selected this value before narrowing it.\nexport const selected = ${expression};\n`);
      const chainErrors = messages.filter(message => message.ruleId === 'local/no-chained-type-assertions');

      assert.equal(chainErrors.length, 1, JSON.stringify(messages));
    }
  });

  test('consumer policy accepts a justified assertion through transparent wrappers', async () => {
    const messages = await lintConsumer('declare const value: "selected" | "other";\n// SAFETY: The caller selected this value before narrowing it.\nexport const selected = (value satisfies "selected" | "other") as "selected";\n');

    assert.ok(messages.every(message => message.ruleId !== 'local/no-chained-type-assertions' && message.ruleId !== 'local/require-safety-comment-for-type-assertion' && message.ruleId !== '@typescript-eslint/no-unsafe-type-assertion'), JSON.stringify(messages));
  });
});
