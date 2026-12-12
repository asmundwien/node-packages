# @asmundwien/dependency-policy

Declare source structure and ownership as a native [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) configuration. Loading validates the source inventory; dependency-cruiser checks imports.

## Configure a project

Requires Node.js 26 or newer and the [dependency-cruiser peer](./package.json). Name root and package configurations `dependency-policy.config.ts`.

```ts
// dependency-policy.config.ts
import { projectPolicy } from "@asmundwien/dependency-policy";

export default await projectPolicy({ root: import.meta.dirname })
  .package("packages/example")
  .build();
```

`root` must be absolute. Package paths are relative to it, must remain inside it after symlink resolution, and cannot duplicate or overlap. Only registered package configurations execute; each must default-export a `packagePolicy()` declaration.

```ts
// packages/example/dependency-policy.config.ts
import { packagePolicy } from "@asmundwien/dependency-policy";

const serviceFiles = ["service.ts", "types.ts"] as const;

export default packagePolicy()
  .files("index.ts", "setup.ts")
  .publicModule("api", ["request.ts"], (api) => {
    api.module("storage", ["client.ts"]);
  })
  .module(["primary", "secondary"], serviceFiles);
```

## Declarations

- `.files(...)` declares required files. A module's file-list argument is equivalent.
- `.module(...)` declares private children; `.publicModule(...)` declares public children.
- Both module methods return the parent, so chaining creates siblings. Name arrays apply the same contract independently to each child; callbacks configure nested scopes.

Paths are literal and relative to `src`, or to the enclosing module. Traversal, globs, overlapping module directories, and files assigned to child modules are rejected.

Every module requires `index.ts`; `src` itself does not. Required files must exist even when unimported.

Inventory validation rejects undeclared files and directories, including empty directories, and source symlinks. Ancestors of declared paths are permitted. Colocated JavaScript and TypeScript `.test.*` files are optional and need no declaration. [ESLint](../lint/docs/reference.md#localrequire-colocated-unit-tests) validates test naming and imports.

## Ownership and imports

An [owner](./CONTEXT.md#language) may import its own implementation files. Imports between owners must use the destination's index entry, including across packages.

Private entries are accessible only to their own owner and direct declaring owner. Public entries and source-root entries are accessible to any checked source. Public visibility does not expose implementation files or private descendants.

These checks include re-exports, literal dynamic imports, and type-only imports. Registered source cannot depend on unregistered `src` roots.

## Run and compose

Run the repository check from its root:

```sh
pnpm dependency-policy:check
```

For other projects, pass the root configuration to dependency-cruiser and cruise the registered source directories. `build()` returns native `IConfiguration` for composition with other rules and options.

Defaults resolve workspace symlinks and follow workspace imports but stop at `node_modules`. Resolution options apply to the whole graph, not separate package TypeScript projects.

Rules reject file cycles, including type-only cycles, and cross-package folder cycles. These use dependency-cruiser's file and folder graphs. pnpm's [`disallowWorkspaceCycles`](../../pnpm-workspace.yaml) separately checks workspace manifest dependencies.
