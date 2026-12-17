# @asmundwien/tsconfig

Complete compiler standards for source-executed Node.js ESM projects. Each package or tooling scope selects a standard and its own input files.

Install with the TypeScript and `@types/node` peers in [package.json](./package.json). See the [runtime baseline](../../docs/adr/0001-runtime-and-language-baseline.md) for the supported Node.js version.

## Choose a standard

| Preset              | Use                                                            |
| ------------------- | -------------------------------------------------------------- |
| `node.json`         | Node.js TypeScript source and tests.                           |
| `node-with-js.json` | Node.js projects with checked JavaScript alongside TypeScript. |

Both standards apply the same strictness, Node environment, and source-execution policy. Type checking writes no output. Choose a preset and configure local file selection; compiler settings belong to the selected standard.

## Configure a package

Create `tsconfig.json` beside the package's `package.json`:

```json
{
  "extends": "@asmundwien/tsconfig/node.json",
  "include": ["src/**/*", "dependency-policy.config.ts"]
}
```

Include the source, colocated tests, and tooling declarations owned by this scope. Explicitly include dynamically loaded declarations because the compiler cannot discover them through a computed import.

For a package with JavaScript source or configuration:

```json
{
  "extends": "@asmundwien/tsconfig/node-with-js.json",
  "include": ["src/**/*", "*.mjs", "dependency-policy.config.ts"]
}
```

The JavaScript standard checks both languages, including JSDoc types. It retains the full TypeScript standard.

## Configure root tooling

Keep a separate root `tsconfig.json` for root-owned inputs:

```json
{
  "extends": "@asmundwien/tsconfig/node.json",
  "include": ["dependency-policy.config.ts"]
}
```

```text
root tsconfig.json             ---> root tooling inputs
packages/a/tsconfig.json       ---> package a inputs
packages/b/tsconfig.json       ---> package b inputs
```

Each project selects its own complete standard. The root project does not replace package projects. Editors discover each file's nearest `tsconfig.json`.

File selection establishes compilation roots, not isolation. Imports can bring additional files into a project; an imported package's configuration does not take over when its source is checked.

## Run type checking

Add a script to the configured scope's `package.json`:

```json
{
  "scripts": {
    "typecheck": "tsc"
  }
}
```

Run `pnpm typecheck` locally and in CI alongside [lint's compiler-dependent checks](../lint/docs/reference.md#compiler-checks). In this repository, the root script runs both root and package compiler projects.

## Source requirements

Use Node ESM through `"type": "module"` in `package.json` or `.mts` files. Relative TypeScript imports use explicit `.ts` or `.mts` extensions. Use type-only imports and erasable TypeScript syntax so Node can execute the source without a transform.

Node executes source independently of the compiler configuration. Type declarations do not supply runtime APIs; use APIs supported by the selected runtime.

When adjusting or adding a standard, read [the layer intent and maintenance guidance](./docs/contributing.md).
