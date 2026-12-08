import { materializeRules } from '../../../materialization/index.ts';

import { typeDeclarationConventionDecisions } from './declaration-convention.ts';
import { typeExpressionConventionDecisions } from './expression-convention.ts';
import { typeSimplificationDecisions } from './simplification.ts';

export const typeConventions = materializeRules({
  ...typeDeclarationConventionDecisions,
  ...typeExpressionConventionDecisions,
  ...typeSimplificationDecisions,
});
