import { materializeRules } from '../../configuration/materialize-rules.ts';

import { frameworkConfigRulesOptions } from './framework-config.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const frameworkConfigRules = materializeRules({
  'import-x/no-default-export': {
    configuration: ['off', ...frameworkConfigRulesOptions['import-x/no-default-export']],
    explanation:
      'ESLint, Prettier, and Vitest configuration entry points may use the default export their loaders require.',
    kind: 'relax',
    purposes: ['standardization'],
    reason: 'compatibility',
  },
} satisfies RuleDecisions);
