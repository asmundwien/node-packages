import { localRegistry } from '../../plugins/registry/local.ts';

import { localRules } from './local.ts';
import { typedLocalRules } from './typed-local.ts';

import type { ConfigDecision } from '../../materialization/index.ts';
import type { ESLint, Linter } from 'eslint';

const { configuration: syntaxPolicy } = {
  configuration: {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    name: '@asmundwien/lint/local',
    // SAFETY: Native rule cases verify this JavaScript plugin; the two libraries expose different language-neutral plugin declarations.
    plugins: { local: localRegistry as ESLint.Plugin },
    rules: localRules,
  },
  explanation:
    'Apply syntax-only local diagnostics to every supported source extension without requiring compiler services.',
  purposes: ['correctness', 'standardization', 'enforcement-integrity'],
} satisfies ConfigDecision<Linter.Config>;

const { configuration: typedPolicy } = {
  configuration: {
    files: ['**/*.{ts,tsx,mts,cts}'],
    name: '@asmundwien/lint/local/typescript',
    rules: typedLocalRules,
  },
  explanation: 'Restrict compiler-backed local diagnostics to TypeScript inputs with Project Service information.',
  purposes: ['correctness', 'architectural-prevention'],
} satisfies ConfigDecision<Linter.Config>;

export const local: Linter.Config[] = [syntaxPolicy, typedPolicy];
