import path from 'node:path';

export const typedRuleTesterConfig = {
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: ['*.ts', '*.tsx', '*.mts', '*.cts'] },
      tsconfigRootDir: path.resolve(import.meta.dirname, '..'),
    },
  },
};

export { RuleTester } from './rule-tester.ts';
