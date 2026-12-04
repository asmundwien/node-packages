import finalPlugin from '@eslint-react/eslint-plugin';
import { defineConfig } from 'eslint/config';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

import { reactHookRulesOptions } from './react-hook-option-rules.ts';
import { reactHookRules } from './react-hook-rules.ts';
import { reactRulesOptions } from './react-option-rules.ts';
import { reactRules } from './react-rules.ts';

import type { Linter } from 'eslint';

export const react: Linter.Config[] = defineConfig({
  files: ['**/*.{ts,tsx,mts,cts}'],
  languageOptions: {
    globals: globals.browser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
  name: '@asmundwien/lint/react',
  plugins: { '@eslint-react': finalPlugin, 'react-hooks': { meta: hooks.meta, rules: hooks.rules } },
  rules: {
    ...reactHookRules,
    ...reactRules,
  },
  settings: {
    'react-x': {
      importSource: 'react',
      polymorphicPropName: 'as',
      version: '19.0.0',
    },
  },
});

export const reactRuleOptions = {
  ...reactHookRulesOptions,
  ...reactRulesOptions,
} as const;
