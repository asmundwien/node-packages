import eslintConfigPrettier from 'eslint-config-prettier/flat';

import { loadArchitecture } from '../../architecture/declaration/index.ts';
import { architectureConfig } from '../../architecture/dependencies/index.ts';

import { globalIgnores, policyAdjustments } from './adjustments.ts';
import { baseline } from './baseline.ts';

import type { ProtectedPolicy } from './policy-options.ts';
import type { SetupOptions } from './setup-options.ts';
import type { Linter } from 'eslint';

/**
Apply human-reviewed policy before independent architecture enforcement.
*/
export async function setupWithPolicy(options: SetupOptions, policy: ProtectedPolicy): Promise<Linter.Config[]> {
  const { runtime, tsconfigRootDir, effect = false } = options;
  const architecture = await loadArchitecture(options);

  return [
    ...globalIgnores(policy.ignores),
    ...baseline({ architecture: true, effect, runtime, tsconfigRootDir }),
    ...policyAdjustments(policy, architecture),
    ...architectureConfig({ architecture, tsconfigRootDir }),
    eslintConfigPrettier,
  ];
}

/**
Load the declared architecture and return the governed ESLint configuration.
*/
export async function setup(options: SetupOptions): Promise<Linter.Config[]> {
  return await setupWithPolicy(options, {});
}

/**
Code policy for packages not enrolled in architecture governance.
*/
export function setupCode(options: Pick<SetupOptions, 'runtime' | 'tsconfigRootDir' | 'effect'>): Linter.Config[] {
  return [...baseline({ ...options, architecture: false }), eslintConfigPrettier];
}
