import { defineConfig } from 'eslint/config';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import { parser, plugin } from 'typescript-eslint';

import { compilerDelegations } from '../compiler/compiler-delegation.ts';
import { coreRuleReplacements } from '../compiler/core-replacement.ts';
import { typeClassConventions } from '../convention/class-convention.ts';
import { typeConventions } from '../convention/convention.ts';
import { typeSafety } from '../safety/safety.ts';

import type { ConfigDecision } from '../../../materialization/index.ts';
import type { Linter } from 'eslint';

const { configuration: typescriptConfig } = {
  configuration: {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
      parser,

      // Project Service supplies lint types, not consumer compiler diagnostics.
      parserOptions: { projectService: true },
      sourceType: 'module',
    },
    name: '@asmundwien/lint/typescript',
    plugins: {
      '@typescript-eslint': plugin,
      unicorn: eslintPluginUnicorn,
    },
    settings: {
      'import-x/extensions': ['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'],
    },
  },
  explanation:
    "Apply typed rules to TypeScript files using the TypeScript parser and plugin. Use Project Service to select each file's nearest tsconfig for type-aware rules, matching editor project discovery. Treat sources as ESM and resolve the supported TypeScript and JavaScript extensions with import-x.",
  purposes: ['correctness'],
} satisfies ConfigDecision<Linter.Config>;

export const typescript: Linter.Config[] = defineConfig({
  ...typescriptConfig,
  rules: {
    ...compilerDelegations,
    ...coreRuleReplacements,
    ...typeClassConventions,
    ...typeConventions,
    ...typeSafety,
  },
});
