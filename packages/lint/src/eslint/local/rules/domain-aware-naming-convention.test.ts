import { RuleTester } from '../test/rule-tester.ts';
import { domainAwareNamingConventionRule } from './domain-aware-naming-convention.ts';

const tester = new RuleTester();
const options = [{
  selector: 'default',
  format: ['camelCase'],
}, {
  selector: 'variable',
  format: ['camelCase', 'UPPER_CASE'],
}, {
  selector: 'typeLike',
  format: ['PascalCase'],
}];

tester.run('@typescript-eslint/naming-convention', domainAwareNamingConventionRule, {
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
      options: [{ selector: 'default', format: null }],
    },
  ],
  invalid: [
    {
      code: 'const settings = { RETRY_COUNT: 2 };',
      options,
      errors: [{ messageId: 'doesNotMatchFormat' }],
    },
    {
      code: 'const SETTINGS = { RETRY: "retry" } as const;',
      options,
      errors: [{ messageId: 'doesNotMatchFormat' }],
    },
    {
      code: 'class Settings { RETRY_COUNT = 2; }',
      options,
      errors: [{ messageId: 'doesNotMatchFormat' }],
    },
    {
      code: 'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS]; type bad_type = string;',
      options,
      errors: [{ messageId: 'doesNotMatchFormat' }],
    },
    {
      code: 'const STATUS = { OPEN: "open", CLOSED: "closed" } as const; type Status = typeof STATUS[keyof typeof STATUS]; const bad_name = STATUS.OPEN;',
      options,
      errors: [{ messageId: 'doesNotMatchFormat' }],
    },
  ],
});
