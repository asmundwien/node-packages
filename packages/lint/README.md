# @asmundwien/lint

ESLint policy for TypeScript ESM projects. See the [policy reference](./docs/reference.md) for rule contracts and [contributing](./docs/contributing.md) for maintenance.

## Setup

Requires Node.js 26 or newer. Install `@asmundwien/lint` with its [ESLint and TypeScript peers](./package.json).

Create `eslint.config.mjs` in the project root:

```js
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
