import { localRegistry } from '../../plugins/local/registry.ts';

import { localRules } from './local.policy.ts';
import { typedLocalRules } from './typed-local.policy.ts';

import type { ConfigDecision } from '../../configuration/materialize-rules.ts';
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

export { localRulesOptions } from './local.options.ts';
