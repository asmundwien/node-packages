import { materializeRules } from '../../configuration/materialize-rules.ts';

import { unicornApiRulesOptions } from './unicorn-api.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const unicornApiModulesRules = materializeRules({
  'unicorn/prefer-export-from': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-export-from']],
    explanation:
      'Use export-from declarations for reexports so reviewers can distinguish forwarded APIs from locally used imports.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-global-this': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-global-this']],
    explanation: 'Use globalThis so global access uses the same name across browser, worker, and Node environments.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-identifier-import-export-specifiers': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-identifier-import-export-specifiers']],
    explanation:
      'Use identifier import and export specifiers where possible so public names use ordinary searchable binding syntax.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-import-meta-properties': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-import-meta-properties']],
    explanation:
      'Use import.meta.dirname and import.meta.filename so ESM file paths do not require repeated URL conversion boilerplate.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-json-import': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-json-import']],
    explanation:
      'Use JSON imports for supported static data dependencies so reviewers find them in the module dependency list.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-module': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-module']],
    explanation:
      'Use ESM rather than CommonJS globals, require(), export assignments, or redundant strict directives so modules follow one loading model.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-node-protocol': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-node-protocol']],
    explanation:
      'Prefix Node builtins with node: so reviewers can distinguish platform imports from installed packages.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
  'unicorn/prefer-type-literal-last': {
    configuration: ['error', ...unicornApiRulesOptions['unicorn/prefer-type-literal-last']],
    explanation:
      'Put type literals last in unions so generated type declarations follow one reviewable ordering convention.',
    kind: 'enforce',
    purposes: ['standardization'],
  },
} satisfies RuleDecisions);
