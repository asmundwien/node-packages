import { describe } from "vitest";

import { ruleOptions } from '@asmundwien/lint/eslint';

import { RuleTester } from '../test/rule-tester.ts';

import { domainAwareNamingConventionRule } from './domain-aware-naming-convention.ts';

const tester = new RuleTester();

const options = [{
  format: ['camelCase'],
  selector: 'default',
}, {
  format: ['camelCase', 'UPPER_CASE'],
  selector: 'variable',
}, {
  format: ['PascalCase'],
  selector: 'typeLike',
}];

const baselineOptions = [...ruleOptions.typescript['@typescript-eslint/naming-convention']];

const cases = {
  invalid: [
    {
      code: 'const settings = { "plugin/rule-name": "error" };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const customer = { "first-name": "Ada" };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const settings = { "anything goes!": true };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const settings = { "retry_count": 3 };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const settings = { "RETRY_COUNT": 3 };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const actions = { "run-task"() {} };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'interface Headers { "x-request-id": string; }',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options: baselineOptions,
    },
    {
      code: 'const settings = { RETRY_COUNT: 2 };',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const SETTINGS = { RETRY: "retry" } as const;',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'class Settings { RETRY_COUNT = 2; }',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS]; type bad_type = string;',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS]; const bad_name = STATUS.OPEN;',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const COUNTS = { TOTAL: 1 } as const; type Counts = typeof COUNTS[keyof typeof COUNTS];',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const HANDLERS = { OPEN: () => true } as const; type Handlers = typeof HANDLERS[keyof typeof HANDLERS];',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const NODES = { OPEN: { test: isNode } } as const; type Nodes = typeof NODES[keyof typeof NODES];',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const STATUS = { OPEN: "open" } as const; type Status = typeof STATUS[keyof typeof OTHER];',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const STATUS = { OPEN: "open" } as const; type Renamed = typeof STATUS[keyof typeof STATUS];',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
    {
      code: 'const STATUS = { OPEN: "open" } as const; type Status = typeof STATUS[keyof typeof STATUS]; function local() { const STATUS = { OPEN: "open" } as const; }',
      errors: [{ messageId: 'doesNotMatchFormat' }],
      options,
    },
  ],
  valid: [
    {
      code: 'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS];',
      options,
    },
    {
      code: 'const settings = { retryCount: 2 };',
      options,
    },
    {
      code: 'const settings = { UPPER: 2 };',
      options: [{ format: null, selector: 'default' }],
    },
    {
      code: 'const STATUS = { OPEN: "open" } as const satisfies Record<string, string>; type Status = typeof STATUS[keyof typeof STATUS];',
      options,
    },
    {
      code: "const QUOTE = { DOUBLE: '\"', SINGLE: \"'\", ESCAPED: '\\u0061' } as const; type Quote = typeof QUOTE[keyof typeof QUOTE];",
      options,
    },
    {
      code: 'const settings = { RETRY_COUNT: 2 };',
      options: [{ filter: '^RETRY_COUNT$', format: ['UPPER_CASE'], selector: 'objectLiteralProperty' }],
    },
  ],
};

describe("domain-aware naming", () => {
  tester.run('@typescript-eslint/naming-convention', domainAwareNamingConventionRule, cases);
});
