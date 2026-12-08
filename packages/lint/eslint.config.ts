import { setupWithPolicy } from '@asmundwien/lint/eslint/policy';

import { policy } from './policy.ts';
import { options } from './tooling.ts';

export default setupWithPolicy(options, policy);
