import { runArchitecture } from '@asmundwien/lint/architecture';

import { policy } from './policy.ts';
import { options } from './tooling.ts';

await runArchitecture({ options, policy });
