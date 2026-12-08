# @asmundwien/lint

ESLint policy for TypeScript ESM projects. See the [policy reference](./docs/reference.md) for rule contracts and [contributing](./docs/contributing.md) for maintenance.

## Setup

Requires Node.js 26 or newer. Consume `@asmundwien/lint` through `workspace:*` with its [ESLint and TypeScript peers](./package.json).

Create `eslint.config.ts` in the project root and include it in your compiler project. Enable [ESLint's native TypeScript loading](https://eslint.org/docs/latest/use/configure/configuration-files#native-typescript-support) with the scripts below:

```ts
import { setup } from '@asmundwien/lint/eslint';

export default setup({
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
  architecture: './architecture.json',
});
```

`setup` returns a Promise of an ESLint flat config array; ESLint awaits the exported value. `SetupOptions` is also exported. See [project selection](./docs/reference.md#file-applicability-and-project-selection) and [required compiler checks](./docs/reference.md#compiler-checks).

Declare owned source modules and interfaces in `architecture.json`. See [architecture and policy authority](./docs/reference.md#architecture-and-policy-authority) for the contract and native-tool caveats.

Add scripts and run both `lint:check` and fresh complete `architecture:check` in CI. Use the [lint package's architecture command entrypoint](./architecture.ts) as the command integration example:

```json
{
  "scripts": {
    "lint": "eslint --flag unstable_native_nodejs_ts_config . --fix --max-warnings=0",
    "lint:check": "eslint --flag unstable_native_nodejs_ts_config . --max-warnings=0"
  }
}
```

For VS Code, set `eslint.options.flags` to `["unstable_native_nodejs_ts_config"]` and ensure the ESLint extension runs on Node.js 26 or newer. Workspace dependencies resolve to source files outside `node_modules`; retain Node's default symlink resolution.

## Setup options

| Option            | Required | Default | Use                                                                         |
| ----------------- | -------- | ------- | --------------------------------------------------------------------------- |
| `runtime`         | Yes      | None    | `node`, `react`, or runtime-neutral `generic` policy.                       |
| `tsconfigRootDir` | Yes      | None    | Absolute compiler and import-resolver root.                                 |
| `architecture`    | Yes      | None    | Architecture declaration path, resolved from the compiler root.             |
| `effect`          | No       | `false` | Enable Effect service, tagged-value construction, and matching conventions. |

Packages not enrolled in architecture governance may use the explicitly code-only `setupCode` with runtime, compiler root, and optional Effect selection. It does not provide architectural enforcement.
