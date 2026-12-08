import { materializeRules } from '../../materialization/index.ts';

import { vitestAssertionDecisions } from './vitest-assertion.ts';
import { vitestDoubleDecisions } from './vitest-double.ts';
import { vitestStructureDecisions } from './vitest-structure.ts';

export const vitestRules = materializeRules({
  ...vitestStructureDecisions,
  ...vitestAssertionDecisions,
  ...vitestDoubleDecisions,
});
