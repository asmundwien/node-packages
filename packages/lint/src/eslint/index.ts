import eslintConfigPrettier from "eslint-config-prettier/flat";

import { base } from "./base/index.ts";
import { effect as effectPolicy } from "./local/effect/index.ts";
import { local } from "./local/index.ts";
import { runtimeConfig } from "./runtime-config.ts";
import { typescript } from "./typescript/index.ts";
import { vitest } from "./vitest/index.ts";

import type { Runtime } from "./runtime-config.ts";
import type { Linter } from "eslint";

/**
 * Project settings for {@link setup}.
 */
export interface SetupOptions {
  /**
   * Selects environment-specific rules, globals and import resolution. Use `generic` for runtime-neutral code, `node` for Node.js, or `react` for React 19 browser projects.
   */
  readonly runtime: Runtime;

  /**
   * Absolute project root containing the import resolver's `tsconfig.json`.
   */
  readonly tsconfigRootDir: string;

  /**
   * Enables Effect service, tagged-value construction and matching conventions. Defaults to false.
   */
  readonly effect?: boolean;
}

/**
 * Creates an ordered ESLint flat configuration for a TypeScript ESM project.
 *
 * Shared rules and type-aware TypeScript checks always apply. Runtime settings follow the shared policy, and Vitest rules apply within their test-file scopes. See the [project-selection contract](../../README.md#setup) for compiler project discovery.
 * @param options - Runtime selection, compiler project root and optional Effect conventions.
 * @param options.runtime - Selects runtime rules, globals and import resolution as described by {@link SetupOptions.runtime}.
 * @param options.tsconfigRootDir - Project root as described by {@link SetupOptions.tsconfigRootDir}.
 * @param options.effect - Enables the conventions described by {@link SetupOptions.effect}.
 * @returns Flat configuration ready to export or compose with file-scoped overrides.
 * @example
 * ```ts
 * export default setup({
 * runtime: 'node',
 * tsconfigRootDir: import.meta.dirname,
 * });
 * ```
 */
export function setup({ runtime, tsconfigRootDir, effect = false }: SetupOptions): Linter.Config[] {
  return [
    ...base,
    ...typescript,
    ...runtimeConfig({ runtime, tsconfigRootDir }),
    {
      basePath: tsconfigRootDir,
      files: ["dependency-policy.config.ts"],
      name: "@asmundwien/lint/dependency-policy-config",
      rules: {
        // [architectural-prevention] Policy declarations use repository-owned tooling; package manifests do not own these dependencies.
        "import-x/no-extraneous-dependencies": "off",
      },
    },
    ...vitest,
    ...local,
    ...(effect ? effectPolicy : []),
    // [standardization] Delegate layout to Prettier so ESLint fixes cannot impose conflicting formatting on consumers.
    eslintConfigPrettier,
  ];
}

export { ruleOptions } from "./policy-rules.ts";
