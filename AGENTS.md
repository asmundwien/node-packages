## Compatibility

The packages have no consumers yet. Breaking changes are acceptable; backward compatibility is not required.

## Maitenance

We dont want to invent what the ecosystem allready has to offer; dont invent the weel. The precedent is to accept a different policy when that removes enough custom machinery. Rather than forcing the ecosystem or adjusting best practices to meet our exact order, it is we who should continously alter our standards to fit existing tooling and best practices. This vastly reduces complexity that we dont want responsibility of maintaining.

Follow the [architecture change policy](docs/configuration-policy.md#architecture-changes) when implementation needs outgrow the current design.

## Documentation

### All documentation must be canonical

Documentation is never historical unless that is its explicit purpose. Describe the current behavior, contracts and procedures as the authoritative reference. Omit implementation history, future plans, status commentary and lists of what the system does not do. Update it alongside implementation changes. This also applies to comments and jsdocs.

### Never repeat yourself

Keep each fact in one authoritative location and link to it elsewhere.

## Installing node modules locally

Unless you have a very spesiffic reason not to, always use package versions that satisfy the default waiting period enforced by `pnpm`.
