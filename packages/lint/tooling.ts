import type { SetupOptions } from '@asmundwien/lint/eslint';

export const options = {
  architecture: './architecture.json',
  runtime: 'node',
  tsconfigRootDir: import.meta.dirname,
} satisfies SetupOptions;
