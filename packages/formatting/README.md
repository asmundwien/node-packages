# @asmundwien/formatting

Shared formatting policy. The `@asmundwien/formatting/prettier` export supplies a native ESM Prettier configuration. See the [configuration](./src/prettier.config.mjs) for options and rationale.

## Setup

Requires Node.js 26 or newer. Install `@asmundwien/formatting` with its [Prettier peer](./package.json).

Reference the shared configuration in the consuming project's `package.json`:

```json
{
  "prettier": "@asmundwien/formatting/prettier",
  "scripts": {
    "format": "prettier . --write",
    "format:check": "prettier . --check"
  }
}
```

Run `pnpm format` to apply formatting and `pnpm format:check` in CI. Prettier reads the project's `.gitignore`; put additional generated-file exclusions in the project's `.prettierignore`.

For lint integration, use the [shared lint policy](../lint/docs/reference.md#formatting).

## Project-specific options

To override shared options, use `prettier.config.mjs` as the project's configuration:

```js
import config from "@asmundwien/formatting/prettier";

export default {
  ...config,
  printWidth: 100,
};
```

Follow the [configuration policy](../../docs/configuration-policy.md) for shared decisions and approved exceptions. See [contributing](../../docs/contributing.md) for repository checks.
