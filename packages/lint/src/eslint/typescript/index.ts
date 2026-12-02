import { defineConfig } from 'eslint/config';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import { parser } from 'typescript-eslint';

import { compilerDelegations } from './compiler-delegation-rules.ts';
import { coreRuleReplacements } from './core-replacement-rules.ts';
import { typeConventions } from './type-convention-rules.ts';
import { typeSafety } from './type-safety-rules.ts';
import { typescriptRegistry } from './typescript-registry.ts';

import type { Linter } from 'eslint';

export const typescript: Linter.Config[] = defineConfig({
  files: ['**/*.{ts,tsx,mts,cts}'],
  languageOptions: {
    parser,

    // [correctness] Use Project Service to select each file's nearest tsconfig for type-aware rules, matching editor project discovery.
    parserOptions: { projectService: true },
    sourceType: 'module',
  },
  name: '@asmundwien/lint/typescript',
  plugins: {
    '@typescript-eslint': typescriptRegistry,
    unicorn: eslintPluginUnicorn,
  },
  rules: {
    ...compilerDelegations,
    ...coreRuleReplacements,
    ...typeConventions,
    ...typeSafety,
  },
  settings: {
    'import-x/extensions': ['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'],
  },
});

export { typescriptRuleOptions } from './typescript-option-rules.ts';
