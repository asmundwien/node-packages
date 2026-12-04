import plugin from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import { importX } from 'eslint-plugin-import-x';
import regexp from 'eslint-plugin-regexp';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';

import { baseRules } from './base-rules.ts';
import { frameworkConfigRules } from './framework-config-rules.ts';

import type { Linter } from 'eslint';

export const base: Linter.Config[] = defineConfig(
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: { ecmaFeatures: { jsx: true } },
      sourceType: 'module',
    },
    linterOptions: {
      // [enforcement-integrity] Keep rule configuration outside source comments so generated code cannot bypass repository lint obligations inline.
      noInlineConfig: true,

      // [enforcement-integrity] Report obsolete disable directives as errors so stale suppression attempts do not remain in reviewed source.
      reportUnusedDisableDirectives: 'error',

      // [enforcement-integrity] Report unused inline configurations as errors so ineffective local policy changes cannot masquerade as enforced obligations.
      reportUnusedInlineConfigs: 'error',
    },
    name: '@asmundwien/lint/base',
    plugins: {
      '@stylistic': plugin,
      'import-x': importX,
      regexp,
      unicorn: eslintPluginUnicorn,
    },
    rules: baseRules,
    settings: {
      // [correctness] Configure module analysis separately from resolution so JSX imports receive export and cycle checks.
      'import-x/extensions': ['.js', '.jsx', '.mjs', '.cjs'],
    },
  },
  {
    files: [
      '**/eslint.config.{js,mjs,cjs,ts,mts,cts}',
      '**/prettier.config.{js,mjs,cjs,ts,mts,cts}',
      '**/vitest.config.{js,mjs,cjs,ts,mts,cts}',
    ],
    name: '@asmundwien/lint/base/framework-config-exports',
    rules: frameworkConfigRules,
  },
);

export { baseRuleOptions } from './base-option-rules.ts';

export { frameworkConfigRulesOptions } from './framework-config-option-rules.ts';
