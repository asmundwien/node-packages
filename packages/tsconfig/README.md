# @asmundwien/tsconfig

Strict TypeScript presets. Install with the TypeScript and `@types/node` peers in [package.json](./package.json). See the [runtime baseline](../../docs/adr/0001-runtime-and-language-baseline.md).

## Setup

| Preset      | Use                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------ |
| `node.json` | Extends `base.json` with NodeNext, ES2025, `ESNext.Array`, `ESNext.Error`, and Node types. |
| `base.json` | Shared source policy; consumers choose environment settings.                               |

For Node.js:

```json
{
  "extends": "@asmundwien/tsconfig/node.json",
  "compilerOptions": {
    "noEmit": true
  },
  "include": ["src/**/*"]
}
```

Consumers choose file selection and build options. Run `pnpm exec tsc --project tsconfig.json` in CI.

## Source compatibility

Both presets enable `isolatedModules`, `erasableSyntaxOnly`, and `verbatimModuleSyntax`. Use explicit type-only imports. Enums, parameter properties, runtime namespaces, `import =`, and `export =` are rejected.

For Node ESM, set `"type": "module"` in `package.json` or use `.mts`. CommonJS source needs a separately reviewed configuration.

| Import workflow                                   | Consumer settings                                                                         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Run TypeScript source                             | `noEmit: true`, `allowImportingTsExtensions: true`; use explicit `.ts` or `.mts` imports. |
| Emit JavaScript from TypeScript-extension imports | `rewriteRelativeImportExtensions: true`, plus build options.                              |
| Emit JavaScript with runtime extensions in source | Use `.js`, `.mjs`, or `.cjs` imports; no rewriting needed.                                |

Native Node type stripping ignores `tsconfig.json` and `paths` aliases and requires non-JSX source. Declarations do not supply runtime APIs; check availability against the deployed runtime.

## Runtime-neutral and browser projects

For a browser bundler, extend `base.json`:

```json
{
  "extends": "@asmundwien/tsconfig/base.json",
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": [],
    "noEmit": true
  },
  "include": ["src/**/*"]
}
```

Choose `target` and `lib` for the deployed browsers. React TSX also needs `"jsx": "react-jsx"`. Runtime-neutral projects supply their own environment settings.

See [lint's compiler requirements](../lint/docs/reference.md#compiler-checks) when using both packages. Option rationale stays in [base.json](./src/base.json) and [node.json](./src/node.json); see [contributing](./docs/contributing.md) for policy changes.
