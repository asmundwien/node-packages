# Contributing

Use the pnpm version in [package.json](../package.json). `pnpm install --frozen-lockfile` installs dependencies and provisions the declared Node.js runtime.

## Checks

Run from the repository root:

```sh
pnpm format:check
pnpm lint:check
pnpm dependency-policy:check
pnpm typecheck
pnpm test
pnpm knip
pnpm package-manifests:check
pnpm github-actions:check
```

`pnpm format`, `pnpm lint`, and `pnpm package-manifests` apply fixes. Formatting uses the shared [formatting package](../packages/formatting/README.md) across the workspace. See [package.json](../package.json) for all scripts and [Process](./process.md) for action updates.

## Skills

`pnpm rulesync:install` installs locked skills; `pnpm rulesync:update` refreshes sources and the lockfile. Preview generation with `pnpm rulesync:preview`, then write with `pnpm rulesync:apply`.

## Source policy

Write source, scripts, and tests in TypeScript ESM. Limit JavaScript to small tool configuration entry points or explicit interoperability requirements.

Workspace exports must resolve to source without a build. Run type checking separately from execution and include it in CI. Follow the [configuration policy](./configuration-policy.md) for shared rules and exceptions.

Declare checked packages in the root `dependency-policy.config.ts` and source ownership in each package's file of the same name. The root owns the tooling dependencies and loads package declarations asynchronously. See the [dependency-policy README](../packages/dependency-policy/README.md) for public/private area rules and graph limits.
