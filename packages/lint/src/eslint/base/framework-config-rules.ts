import { frameworkConfigRulesOptions } from './framework-config-option-rules.ts';

import type { Linter } from 'eslint';

export const frameworkConfigRules = {
    // [standardization] Off (compatibility): Only eslint.config and vitest.config files with js, mjs, CJS, ts, mts, or cts extensions may use the default export their configuration loaders require.
    'import-x/no-default-export': ['off', ...frameworkConfigRulesOptions['import-x/no-default-export']],
  } satisfies Linter.RulesRecord;
