import { materializeRules } from '../../materialization/index.ts';

import { reactComponentDecisions } from './react-component.ts';
import { reactDomDecisions } from './react-dom.ts';
import { reactJsxDecisions } from './react-jsx.ts';
import { reactLifecycleDecisions } from './react-lifecycle.ts';

export const reactRules = materializeRules({
  ...reactDomDecisions,
  ...reactJsxDecisions,
  ...reactComponentDecisions,
  ...reactLifecycleDecisions,
});
