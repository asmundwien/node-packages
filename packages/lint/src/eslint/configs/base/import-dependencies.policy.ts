import { materializeRules } from '../../configuration/materialize-rules.ts';

import { importRulesOptions } from './import.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const importDependenciesRules = materializeRules({
  'import-x/max-dependencies': {
    configuration: ['error', ...importRulesOptions['import-x/max-dependencies']],
    explanation:
      'Ten dependencies is a chosen review ceiling for module coupling, not proof of a single responsibility.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-absolute-path': {
    configuration: ['error', ...importRulesOptions['import-x/no-absolute-path']],
    explanation: 'Avoid machine-specific absolute imports that fail when consumers install the package elsewhere.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/no-cycle': {
    configuration: ['error', ...importRulesOptions['import-x/no-cycle']],
    explanation:
      'Reject dependency cycles because initialization order and ownership become harder to review across mutually dependent modules.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-extraneous-dependencies': {
    configuration: ['error', ...importRulesOptions['import-x/no-extraneous-dependencies']],
    explanation:
      'Include type-only imports in dependency checks because consumer type resolution also requires reproducible package installation.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/no-relative-packages': {
    configuration: ['error', ...importRulesOptions['import-x/no-relative-packages']],
    explanation:
      'Use sibling packages through their package contracts rather than coupling consumers to internal paths.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-self-import': {
    configuration: ['error', ...importRulesOptions['import-x/no-self-import']],
    explanation:
      "Reject self-imports that read the module's own partially initialized exports instead of local bindings.",
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'import-x/no-unassigned-import': {
    configuration: ['error', ...importRulesOptions['import-x/no-unassigned-import']],
    explanation:
      'Require bound imports so reviewers can trace dependency use instead of accepting unexplained import-time effects.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'import-x/no-unresolved': {
    configuration: ['error', ...importRulesOptions['import-x/no-unresolved']],
    explanation: 'Catch unresolved dependencies before consumers encounter module-loading failures.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
