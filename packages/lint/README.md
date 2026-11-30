# @asmundwien/lint

Preventive ESLint policy for TypeScript ESM projects, intended to reduce human review burden. This guide covers consumer prerequisites, installation, and `setup` options. The [policy reference](./docs/reference.md) defines file applicability and diagnostic contracts; [contributing](./docs/contributing.md) covers policy maintenance.

## Prerequisites

- Use Node.js 26 or newer and the ESLint and TypeScript peer versions in [package.json](./package.json). See the [runtime baseline](../../docs/adr/0001-runtime-and-language-baseline.md) for shared developer and consumer requirements.
- Include every linted TypeScript file in a discoverable compiler project and run compiler checks alongside ESLint. Follow the [project-selection contract](./docs/reference.md#file-applicability-and-project-selection) and [compiler requirements](./docs/reference.md#compiler-checks). The [shared compiler presets](../tsconfig/README.md) supply the required source checks.

## Setup

Install the package, and add ESLint and TypeScript as direct development dependencies at the peer versions required by [package.json](./package.json):

```sh
pnpm add -D @asmundwien/lint
```

Create `eslint.config.mjs` in the project root. `@asmundwien/lint/eslint` exports `setup` and the `SetupOptions` type:

```js
import { setup } from "@asmundwien/lint/eslint";

export default setup({
	runtime: "node",
	tsconfigRootDir: import.meta.dirname,
});
```

`setup` returns an ordered ESLint flat configuration array. See [project selection and import resolution](./docs/reference.md#file-applicability-and-project-selection) when selecting a compiler project or configuring aliases.

Add these scripts to the consumer project's `package.json`:

```json
{
	"scripts": {
		"lint": "eslint . --fix --max-warnings=0",
		"lint:check": "eslint . --max-warnings=0"
	}
}
```

Run `pnpm lint` locally to apply available fixes. Run `pnpm lint:check` in CI to check without changing files. Both commands fail on remaining errors or warnings. Inline ESLint configuration is disabled; `--max-warnings=0` also makes attempted inline configuration fail validation. Local spacing fixes add whitespace only.

## Setup options

| Option | Required | Default | Use |
| --- | --- | --- | --- |
| `runtime` | Yes | None | `"node"` for Node.js, `"react"` for React 19 browser projects, or `"generic"` for runtime-neutral TypeScript. |
| `tsconfigRootDir` | Yes | None | Absolute directory containing the import resolver's `tsconfig.json`. Also sets the parser's project root. |
| `effect` | No | `false` | Set to `true` for Effect service, tagged-value construction, and matching conventions. |

Shared ESM and general local rules apply across JavaScript and TypeScript source extensions. Type-aware rules apply to TypeScript files; Vitest rules apply within their test-file scopes. The reference defines [runtime and file applicability](./docs/reference.md#file-applicability-and-project-selection), [Vitest policy](./docs/reference.md#vitest-policy), and every [local diagnostic ID](./docs/reference.md#local-rule-index).

## File-specific overrides

Keep `setup(options)` as the baseline. Exceptions require human approval and one exact-file override block per adjusted file. Follow the authoritative [override structure and example](./docs/reference.md#file-specific-overrides).

## Safety and local rules

Read the [assertion contract](./docs/reference.md#localrequire-safety-comment-for-type-assertion) before adding a cast. The reference defines [general local rules](./docs/reference.md#general-local-rules), [opt-in Effect rules](./docs/reference.md#opt-in-effect-rules), accepted alternatives, and [analysis limits](./docs/reference.md#local-analysis-limits). Diagnostic-free code still requires boundary validation and clear ownership.
