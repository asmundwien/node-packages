import eslintConfigPrettier from 'eslint-config-prettier/flat';

import { globalIgnores, policyAdjustments } from './adjustments.ts';
import { architectureConfig } from './architecture-config.ts';
import { baseline } from './baseline.ts';

import type { SetupOptions } from './setup-options.ts';
import type { Linter } from 'eslint';

/**
Creates an ordered ESLint flat configuration for a TypeScript ESM project.

Shared rules and type-aware TypeScript checks always apply. Runtime and test policies retain their file scopes. Architecture enforcement, shared adjustments and exact-file exceptions follow the baseline. Prettier compatibility applies last.

@param options - Project settings, named architecture scopes and reviewed policy changes.
@returns Native flat configuration. Export this array directly; see the package reference for scope and compiler requirements.

@example
```ts
export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
});
```
*/
export function setup<const Layer extends string = never>(options: SetupOptions<Layer>): Linter.Config[] {
  const { runtime, tsconfigRootDir, effect = false, architecture } = options;

  return [
    ...globalIgnores(options.ignores),
    ...baseline({ architecture: architecture !== undefined, effect, runtime, tsconfigRootDir }),
    ...(architecture === undefined ? [] : [architectureConfig({ architecture, tsconfigRootDir })]),
    ...policyAdjustments(options),
    // [standardization] Delegate layout to Prettier so ESLint fixes cannot impose conflicting formatting on consumers.
    eslintConfigPrettier,
  ];
}
