import { Linter } from 'eslint';
import { parser, plugin } from 'typescript-eslint';
import { describe, expect, test } from 'vitest';

import { typeConventions } from './type-convention.policy.ts';

const config: Linter.Config = {
  languageOptions: { parser },
  plugins: { '@typescript-eslint': plugin },
  rules: { '@typescript-eslint/naming-convention': typeConventions['@typescript-eslint/naming-convention'] },
};

const linter = new Linter();

const invalidCases = [
  'const settings = { "plugin/rule-name": "error" };',
  'const customer = { "first-name": "Ada" };',
  'const settings = { "anything goes!": true };',
  'const settings = { "retry_count": 3 };',
  'const settings = { _retry_count_: 3 };',
  'const actions = { "run-task"() {} };',
  'const handlers = { RUN_TASK: () => true };',
  'interface Headers { "x-request-id": string; }',
  'interface Settings { RETRY_COUNT: number; }',
  'class Settings { RETRY_COUNT = 2; }',
  'type bad_type = string;',
  'const bad_name = 1;',
];

const validCases = [
  'const settings = { retryCount: 2 };',
  'const settings = { _tag: "Ready", _retryCount_: 2 };',
  'const settings = { _RETRY_COUNT_: 2 };',
  'const settings = { RETRY_COUNT: 2 };',
  'const settings = { "RETRY_COUNT": 3 };',
  'const SETTINGS = { RETRY: "retry" } as const;',
  'const settings = { nested: { RETRY_COUNT: 2 } };',
  'const RETRY_COUNT = 2; const settings = { RETRY_COUNT };',
  'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS];',
  'const STATUS = { OPEN: "open" } as const satisfies Record<string, string>; type Status = typeof STATUS[keyof typeof STATUS];',
  'const COUNTS = { TOTAL: 1 } as const; type Counts = typeof COUNTS[keyof typeof COUNTS];',
  'const NODES = { OPEN: { test: isNode } } as const; type Nodes = typeof NODES[keyof typeof NODES];',
  'function local() { const STATUS = { OPEN: "open" } as const; }',
];

describe('TypeScript naming policy', () => {
  test.each(invalidCases)('rejects %s', (code) => {
    expect(linter.verify(code, config)).toMatchObject([
      {
        ruleId: '@typescript-eslint/naming-convention',
      },
    ]);
  });

  test.each(validCases)('allows %s', (code) => {
    expect(linter.verify(code, config)).toStrictEqual([]);
  });
});
