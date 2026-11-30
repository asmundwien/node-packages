# @asmundwien/tsconfig

Shared strict TypeScript compiler presets for Node.js and runtime-neutral projects. This guide covers consumer setup and source compatibility. See the [runtime baseline](../../docs/adr/0001-runtime-and-language-baseline.md) for developer and consumer requirements.

## Setup

Install `@asmundwien/tsconfig` with the TypeScript and `@types/node` peer versions in [package.json](./package.json).

| Preset | Use |
| --- | --- |
| `node.json` | Node.js projects. Includes `base.json` and uses NodeNext module classification. |
| `base.json` | Shared policy with your own runtime or build environment. |

For a Node.js project, create `tsconfig.json`:

```json
{
	"extends": "@asmundwien/tsconfig/node.json",
	"compilerOptions": {
		"noEmit": true
	},
	"include": ["src/**/*"]
}
```

Run `pnpm exec tsc --project tsconfig.json` in CI. Set file selection and build options in your project's configuration. The example checks `src` without emitting files. The presets do not configure an output directory or an execution tool.

## Source compatibility

Both presets require erasable TypeScript syntax. Use ordinary JavaScript constructs with type annotations, interfaces, and type aliases. Enums, constructor parameter properties, and runtime-bearing namespaces need TypeScript transformation and are rejected. Replace an enum with a constant object and a derived union, and declare and initialize class properties explicitly instead of using parameter properties.

Source must also work with isolated per-file transpilation. Mark type-only imports and re-exports explicitly, for example `import type { Shape } from "./shape.js"` and `export type { Shape } from "./shape.js"`. Ordinary imports remain runtime imports under `verbatimModuleSyntax`; a transpiler must not guess which imports to erase. Ambient const enums are not a compatible source pattern.

### Node modules and runtime declarations

For Node ESM, set `"type": "module"` in the nearest `package.json` or use `.mts` files. Under NodeNext, `.ts` files follow the nearest package's `type`, `.mts` files are ESM, and `.cts` files are CommonJS. Relative ESM imports must include the runtime extension, commonly `./shape.js` when TypeScript emits JavaScript.

NodeNext can classify CommonJS files, but that does not mean this source policy accepts ordinary ESM imports and exports in them. `verbatimModuleSyntax` rejects rewriting ESM syntax to CommonJS, and `erasableSyntaxOnly` rejects TypeScript's `import =` and `export =` forms. Existing CommonJS source needs a separately reviewed configuration rather than an assumption that the Node preset converts it. The [lint package](../lint/README.md) also applies an ESM source policy.

The Node preset targets `ES2025`, exposes `ES2025`, `ESNext.Array`, and `ESNext.Error` library declarations, and loads only the `node` ambient type package. It does not add DOM globals. Imported dependencies may still supply their own types. Library declarations describe APIs; they do not provide polyfills. Check API availability against your deployed Node version, and keep the required TypeScript and `@types/node` versions in sync with [package.json](./package.json).

### Choosing a .ts import workflow

Choose a workflow explicitly when relative imports name TypeScript source files:

| Workflow | Consumer configuration and responsibility |
| --- | --- |
| Check source, then run it through Node type stripping or a source-aware tool | Set `noEmit: true` and `allowImportingTsExtensions: true`. Use explicit `.ts` or `.mts` relative imports and ensure the execution tool supports them. |
| Emit JavaScript from relative `.ts`, `.tsx`, `.mts`, or `.cts` imports | Set `rewriteRelativeImportExtensions: true` and configure `rootDir`, `outDir`, and any other build options. TypeScript rewrites relative source extensions in emitted JavaScript. |
| Emit JavaScript with runtime extensions already in source | Use relative `.js`, `.mjs`, or `.cjs` imports that resolve to the corresponding TypeScript files during checking. No extension rewriting is needed. |

The presets do not select these workflows. Native Node type stripping does not read `tsconfig.json`, transform JSX, or implement TypeScript `paths` aliases. Compiler acceptance alone does not prove that Node can load a source import. Extension rewriting does not turn aliases or package specifiers into runtime-resolvable paths.

## Runtime-neutral and browser projects

Extend `base.json` and specify the environment instead of inheriting the Node preset. For a browser application whose bundler handles ESM:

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

Choose `target` and `lib` for the deployed browsers and any supplied polyfills. `types: []` prevents automatic inclusion of visible ambient type packages, including Node globals; add only ambient packages the application needs. For runtime-neutral code, omit the DOM libraries and choose module and resolution settings that match its build and consumers. `Bundler` resolution assumes a bundler and is not a substitute for NodeNext when Node loads the output directly.

For React TSX, add `"jsx": "react-jsx"`, install the matching React runtime and type packages, and ensure the build tool transforms JSX. Other JSX runtimes may need different `jsx` and `jsxImportSource` settings. The shared base does not choose a JSX runtime.

## Checks and policy changes

Run compiler checks alongside [ESLint](../lint/README.md), not instead of it. ESLint supplies type information but delegates some diagnostics to the compiler. Follow the lint package's [compiler compatibility requirements](../lint/docs/reference.md#compiler-checks).

The authoritative option rationale stays in the comments in [base.json](./src/base.json) and [node.json](./src/node.json). See [contributing](./docs/contributing.md) for policy changes and exceptions.
