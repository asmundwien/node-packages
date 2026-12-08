import { materializeRules } from '../../../materialization/index.ts';

import { typeBoundarySafetyDecisions } from './boundary-safety.ts';
import { typeCallableSafetyDecisions } from './callable-safety.ts';
import { typeValueSafetyDecisions } from './value-safety.ts';

export const typeSafety = materializeRules({
  ...typeBoundarySafetyDecisions,
  ...typeCallableSafetyDecisions,
  ...typeValueSafetyDecisions,
});
