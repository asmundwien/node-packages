import finalPlugin from '@eslint-react/eslint-plugin';
import { defineConfig } from 'eslint/config';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

import { reactHookRulesOptions } from './react-hook.options.ts';
import { reactHookRules } from './react-hook.policy.ts';
import { reactRulesOptions } from './react.options.ts';
import { reactRules } from './react.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
import type { Linter } from 'eslint';

const { configuration: reactConfig } = {
  configuration: {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    name: '@asmundwien/lint/react',
    plugins: { '@eslint-react': finalPlugin, 'react-hooks': { meta: hooks.meta, rules: hooks.rules } },
    settings: {
      'react-x': {
        importSource: 'react',
        polymorphicPropName: 'as',
        version: '19.0.0',
      },
    },
  },
  explanation:
    'Apply React and hook rules to TypeScript sources with browser globals and JSX parsing. Resolve React APIs from react, recognize the as polymorphic prop, and target React 19.0.0 behavior.',
  purposes: ['correctness'],
} satisfies ConfigDecision<Linter.Config>;

export const react: Linter.Config[] = defineConfig({
  ...reactConfig,
  rules: {
    ...reactHookRules,
    ...reactRules,
  },
});

export const reactRuleOptions = {
  ...reactHookRulesOptions,
  ...reactRulesOptions,
} as const;
