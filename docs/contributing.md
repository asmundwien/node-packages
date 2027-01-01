# Contributing

Use the pnpm version in [package.json](../package.json). `pnpm install --frozen-lockfile` installs dependencies and provisions the declared Node.js runtime.

## Checks

Run from the repository root:

```sh
pnpm format:check
pnpm lint:check
pnpm typecheck
pnpm test
pnpm knip
pnpm package-manifests:check
pnpm github-actions:check
```

`pnpm format`, `pnpm lint`, and `pnpm package-manifests` apply fixes. Formatting uses the shared [formatting package](../packages/formatting/README.md) across the workspace. See [package.json](../package.json) for all scripts and [Process](./process.md) for action updates.

## Testing

Test the smallest module that owns the behavior. Prefer unit testing, use integration tests only for contracts that narrower tests cannot prove.

- Name the plausible failure each case detects. Assert the relevant result, diagnostic data or location, not only a count.
- Cover distinct input classes and meaningful interactions. Test independent dimensions separately rather than multiplying every combination.
- When removing behavior, remove its obsolete tests. Add an absence assertion only when absence is itself a current contract.
- For refactors, use existing behavior tests and static checks. Do not add tests for private structure or renamed symbols.
- For a regression test, demonstrate the intended failure against the broken behavior when feasible, then verify the fix. Do not manufacture a failure for a deletion or behavior-preserving refactor.
- Run affected test files during local verification. The full checks above are the repository quality gate, not the default command for every edit.

## Skills

`pnpm rulesync:install` installs locked skills; `pnpm rulesync:update` refreshes sources and the lockfile. Both commands generate skills after installation.

## Source policy

Write source, scripts, and tests in TypeScript ESM. Limit JavaScript to small tool configuration entry points or explicit interoperability requirements.

Workspace exports must resolve to source without a build. Run type checking separately from execution and include it in CI.

The root owns tooling dependencies.
