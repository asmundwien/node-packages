import { defineConfig } from 'eslint/config';
import n from 'eslint-plugin-n';
import globals from 'globals';

import { nodeRules } from './node-rules.ts';

import type { Linter } from 'eslint';

export const node: Linter.Config[] = defineConfig({
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
  languageOptions: {
    globals: {
      ...globals.nodeBuiltin,
      __dirname: 'off',
      __filename: 'off',
      exports: 'off',
      module: 'off',
      require: 'off',
    },
    sourceType: 'module',
  },
  name: '@asmundwien/lint/node',
  plugins: { n },
  rules: nodeRules,
  settings: {
    node: { version: '>=26.0.0' },
  },
});

export { nodeRulesOptions } from './node-option-rules.ts';
