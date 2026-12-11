# @asmundwien/dependency-policy

Declare package ownership and public/private areas, then compile one native [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) configuration for the project.

## Configure

Use Node.js 26 or newer. The repository root owns the dependency-policy and dependency-cruiser tooling dependencies. Package-local policy files do not need separate tooling dependencies.

Name both the root configuration and each registered package configuration `dependency-policy.config.ts`.

```ts
// dependency-policy.config.ts
import { projectPolicy } from "@asmundwien/dependency-policy";

// [correctness] Resolve package configurations against this root rather than the caller's working directory.
export default await projectPolicy({ root: import.meta.dirname })
  .package("packages/example")
  .build();
```

```ts
// packages/example/dependency-policy.config.ts
import { packagePolicy } from "@asmundwien/dependency-policy";

// [architectural-prevention] Restrict imports to declared area entries rather than their implementation files.
export default packagePolicy()
  // [architectural-prevention] Expose the API entry to other checked sources without exposing its implementation.
  .area({ path: "api", visibility: "public" }, (api) => {
    // [architectural-prevention] Keep storage private to the API owner rather than sibling areas.
    api.area({ path: "storage", visibility: "private" });
  });
```

The root must be an explicit absolute directory. Register package directories relative to that root. Only registered packages load. Each must default-export a `packagePolicy()` declaration. `build()` is asynchronous and loads and executes those package configurations. Missing files, invalid exports, and import failures fail the build with configuration context.

Package declarations have no `build()` method. Every registered package has an implicit `src` source root; it is not configurable. Use `packagePolicy()` without areas when a package needs no area declarations. The source root does not require an `index` file or restrict the package's exported entry points. For example, the formatting package can export `src/prettier.config.mjs` directly.

Top-level area paths are relative to the package's `src` directory. Nested area paths are relative to their enclosing area. Callback nesting declares ownership. Paths must stay inside their owner. Package registrations cannot duplicate or overlap; sibling areas cannot overlap either.

## Import rules

- The deepest declared area owns a file. Undeclared directories belong to their enclosing owner.
- A public area's `index` entry accepts imports from any checked source.
- A private area's `index` entry accepts imports only from files owned by that area or its immediate declaring owner. Sibling areas and other descendants cannot import it.
- Files owned by another source or area cannot import an owner's implementation files, including implementation files at a source root.
- Entry rules cover JavaScript and TypeScript index variants and type-only imports.
- Production source cannot import `.test` files.

See the [domain glossary](./CONTEXT.md) for ownership terms.

## Run and compose

Run the repository check from its root:

```sh
pnpm dependency-policy:check
```

For another project, pass the root configuration to dependency-cruiser and select the source paths to cruise. `build()` returns its native `IConfiguration`; compose native options with normal object spread when needed. Resolution options apply to the whole graph, not separate package TypeScript projects.

The configuration includes every registered package's `src` directory in one graph and resolves workspace symlinks to their real paths. Workspace dependencies remain traversable regardless of npm dependency classification. Native dependency-cruiser rules reject source file cycles and actual folder cycles that cross registered package boundaries. A folder cycle does not require a file cycle, but these checks do not aggregate arbitrary source imports into a complete package-level dependency graph. Opposing imports between packages can involve unrelated folders and need not form a native folder cycle.

pnpm's `disallowWorkspaceCycles: true` rejects cycles in workspace package manifests. That guard checks declared workspace dependencies, not cycles in source imports.

Checks cover the selected graph, not every file in the repository. Unregistered packages, excluded files, and dependencies outside the included source roots are not a complete architecture audit. Native dependency-cruiser resolution and traversal options still determine which dependencies enter that graph.
