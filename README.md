# @asmundwien/node-packages

Shared ESLint, TypeScript, and Prettier configurations for `@asmundwien` projects:

- [@asmundwien/formatting](packages/formatting/README.md)
- [@asmundwien/lint](packages/lint/README.md)
- [@asmundwien/tsconfig](packages/tsconfig/README.md)

[Contributing](docs/contributing.md) · [Action updates](docs/process.md) · [Configuration policy](docs/configuration-policy.md)

## North star

This project is about building strict enforcement layers for agents to operate within, with strict thresholds and clear instructions on what to act when the tooling pushes back. Architecture outgrows itself over time, this is unavoidable. Broken thresholds are symptoms of time to review the architecture and structure, not introduce more exceptions. The tooling is ment to enforce this behaviour to avoid agentic slop generators.

This proposal uses native engines for enforcement and accepts their supported policies where that removes machinery.

## License

[MIT](LICENSE)
