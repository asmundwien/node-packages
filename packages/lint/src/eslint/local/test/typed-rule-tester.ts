import { RuleTester } from '@typescript-eslint/rule-tester';
import { afterAll, describe, test } from 'vitest';

RuleTester.afterAll = afterAll;

RuleTester.describe = (name, registerTests) => { describe(name, () => { registerTests(); }); };

RuleTester.it = test;

RuleTester.itOnly = test.only;

export const typedRuleTesterConfig = {
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ['*.ts', '*.tsx', '*.mts', '*.cts'] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
};

export { RuleTester } from '@typescript-eslint/rule-tester';
