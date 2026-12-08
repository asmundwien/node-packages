import { ESLint } from 'eslint';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import { describe, expect, test } from 'vitest';

import { nativeExceptions } from './eslint/native-contracts.ts';

const decisions = nativeExceptions['src/architecture/dependencies/config.test.ts'];

const config = {
  files: ['**/*.test.ts'],
  plugins: { unicorn: eslintPluginUnicorn },
  rules: {
    'no-restricted-syntax': decisions['no-restricted-syntax'].configuration,
    'unicorn/no-null': decisions['unicorn/no-null'].configuration,
  },
};

const cases = [
  { code: 'export const grant = { internalPath: null };', expected: [] },
  { code: 'export const grant = { "internalPath": null };', expected: [] },
  { code: 'export const grant = { other: null };', expected: ['no-restricted-syntax'] },
  { code: 'export const grant = null;', expected: ['no-restricted-syntax'] },
] as const;

describe('approved native root-target null contract', () => {
  test.each(cases)('restricts $code', async ({ code, expected }) => {
    const eslint = new ESLint({ overrideConfig: config, overrideConfigFile: true });
    const results = await eslint.lintText(code, { filePath: 'native-contract.test.ts' });

    expect(results.flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId))).toStrictEqual(expected);
  });
});
