# @asmundwien/lint

ESLint policy for TypeScript ESM projects. See the [policy reference](./docs/reference.md) for rule contracts and [contributing](./docs/contributing.md) for maintenance.

## Setup

Requires Node.js 26 or newer. Install `@asmundwien/lint` with its [ESLint and TypeScript peers](./package.json).

Create `eslint.config.ts` in the project root. Install `jiti` 2.2.0 or newer as a development dependency for [ESLint's TypeScript loader](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files), and include the configuration in your compiler project:

```ts
import { setup } from '@asmundwien/lint/eslint';

export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
});
```

`setup` returns an ESLint flat config array; `SetupOptions` is also exported. See [project selection](./docs/reference.md#file-applicability-and-project-selection) and [required compiler checks](./docs/reference.md#compiler-checks).

For project-specific rule adjustments, use [separation layers and file-specific overrides](./docs/reference.md#separation-layers-and-file-specific-overrides).

Add scripts and run `lint:check` in CI:

```json
{
  "scripts": {
    "lint": "eslint . --fix --max-warnings=0",
    "lint:check": "eslint . --max-warnings=0"
  }
}
```

## Setup options

| Option            | Required | Default | Use                                                                                                           |
| ----------------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| `runtime`         | Yes      | None    | `"node"` for Node.js, `"react"` for React 19 browser projects, or `"generic"` for runtime-neutral TypeScript. |
| `tsconfigRootDir` | Yes      | None    | Absolute directory containing the import resolver's `tsconfig.json`. Also sets the parser's project root.     |
| `effect`          | No       | `false` | Set to `true` for Effect service, tagged-value construction, and matching conventions.                        |
| `ignores`         | No       | Empty   | Named global exclusions with rationale.                                                                       |
| `architecture`    | No       | None    | Analysis scope, named file layers and dependency permissions.                                                 |
| `adjustments`     | No       | Empty   | Named, scoped rule decisions for shared responsibilities or compatibility contracts.                          |
| `exceptions`      | No       | Empty   | Rule decisions keyed by exact project-relative file path.                                                     |
