import { defineConfig } from 'eslint/config';
import n from 'eslint-plugin-n';
import globals from 'globals';

import { nodeRules } from './node.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
import type { Linter } from 'eslint';

const { configuration: nodeConfig } = {
  configuration: {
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
    settings: {
      node: { version: '>=26.0.0' },
    },
  },
  explanation:
    'Apply the Node plugin to supported source files as ESM, expose Node built-in globals without CommonJS bindings, and check runtime API support against the Node 26.0.0 minimum.',
  purposes: ['correctness'],
} satisfies ConfigDecision<Linter.Config>;

export const node: Linter.Config[] = defineConfig({
  ...nodeConfig,
  rules: nodeRules,
});

export { nodeRulesOptions } from './node.options.ts';
