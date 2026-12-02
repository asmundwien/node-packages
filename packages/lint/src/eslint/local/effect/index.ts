import { effectRegistry } from './effect-registry.ts';
import { effectRules } from './effect-rules.ts';

import type { ESLint, Linter } from 'eslint';

export const effect: Linter.Config = {
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
  name: '@asmundwien/lint/local-effect',

  // SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
  plugins: { 'local-effect': effectRegistry as ESLint.Plugin },
  rules: effectRules,
};

export { effectRulesOptions } from './effect-option-rules.ts';
