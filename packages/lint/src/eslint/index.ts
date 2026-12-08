import eslintConfigPrettier from "eslint-config-prettier/flat";

import { base } from "./base/index.ts";
import { importResolution } from "./import-resolution.ts";
import { effect as effectPolicy } from "./local/effect/index.ts";
import { local } from "./local/index.ts";
import { node } from "./node/index.ts";
import { react } from "./react/index.ts";
import { typescript } from "./typescript/index.ts";
import { vitest } from "./vitest/index.ts";

import type { Runtime } from "./import-resolution.ts";
import type { Linter } from "eslint";

const runtimeConfigs = { generic: [], node, react };

/**
Project settings for {@link setup}.
*/
export interface SetupOptions {
  /**
  Selects environment-specific rules, globals and import resolution. Use `generic` for runtime-neutral code, `node` for Node.js, or `react` for React 19 browser projects.
  */
  readonly runtime: Runtime;

  /**
  Absolute project root containing the import resolver's `tsconfig.json`.
  */
  readonly tsconfigRootDir: string;

  /**
  Enables Effect service, tagged-value construction and matching conventions. Defaults to false.
  */
  readonly effect?: boolean;
}

/**
Creates an ordered ESLint flat configuration for a TypeScript ESM project.

Shared rules and type-aware TypeScript checks always apply. Runtime settings follow the shared policy, and Vitest rules apply within their test-file scopes. See the [project-selection contract](../../README.md#setup) for compiler project discovery.

@param options - Runtime selection, import-resolver project root and optional Effect conventions.
@returns Flat configuration ready to export or compose with file-scoped overrides.

@example
```ts
export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
});
```
*/
export function setup({ runtime, tsconfigRootDir, effect = false }: SetupOptions): Linter.Config[] {
  return [
    ...base,
    ...typescript,
    ...runtimeConfigs[runtime],
    ...importResolution({ runtime, tsconfigRootDir }),
    ...vitest,
    ...local,
    ...(effect ? effectPolicy : []),
    // [standardization] Delegate layout to Prettier so ESLint fixes cannot impose conflicting formatting on consumers.
    eslintConfigPrettier,
  ];
}

export { ruleOptions } from "./policy-rules.ts";
