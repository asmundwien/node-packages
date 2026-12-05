import plugin from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import { importX } from 'eslint-plugin-import-x';
import regexp from 'eslint-plugin-regexp';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';

import { baseRules } from './base.policy.ts';
import { frameworkConfigRules } from './framework-config.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
import type { Linter } from 'eslint';

const { configuration: baseConfig } = {
  configuration: {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: { ecmaFeatures: { jsx: true } },
      sourceType: 'module',
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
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
      'import-x/extensions': ['.js', '.jsx', '.mjs', '.cjs'],
    },
  },
  explanation:
    'Apply the shared rules and registered plugins to JavaScript and TypeScript modules, including JSX. Keep rule configuration outside source comments so generated code cannot bypass repository lint obligations inline. Report obsolete disable directives as errors so stale suppression attempts do not remain in reviewed source. Report unused inline configurations as errors so ineffective local policy changes cannot masquerade as enforced obligations. Configure module analysis separately from resolution so JSX imports receive export and cycle checks.',
  purposes: ['correctness', 'standardization', 'enforcement-integrity'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: frameworkConfig } = {
  configuration: {
    files: [
      '**/eslint.config.{js,mjs,cjs,ts,mts,cts}',
      '**/prettier.config.{js,mjs,cjs,ts,mts,cts}',
      '**/vitest.config.{js,mjs,cjs,ts,mts,cts}',
    ],
    name: '@asmundwien/lint/base/framework-config-exports',
    rules: frameworkConfigRules,
  },
  explanation:
    'Allow loader-required default exports only in the existing ESLint, Prettier, and Vitest configuration entry-point scopes.',
  purposes: ['standardization'],
} satisfies ConfigDecision<Linter.Config>;

export const base: Linter.Config[] = defineConfig(baseConfig, frameworkConfig);
