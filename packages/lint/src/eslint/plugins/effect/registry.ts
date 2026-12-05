import { noManualTaggedConstructionRule } from './visitors/no-manual-tagged-construction.ts';
import { preferEffectMatchRule } from './visitors/prefer-effect-match.ts';

import type { TSESLint } from '@typescript-eslint/utils';

export const effectRegistry: TSESLint.FlatConfig.Plugin = {
  meta: { name: '@asmundwien/lint/local-effect' },
  rules: {
    'no-manual-tagged-construction': noManualTaggedConstructionRule,
    'prefer-effect-match': preferEffectMatchRule,
  },
};
