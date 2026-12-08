import type { Runtime } from './import-resolution.ts';

/**
Ordinary project choices. Policy changes belong to the protected policy interface.
*/
export interface SetupOptions {
  readonly runtime: Runtime;
  readonly tsconfigRootDir: string;
  readonly architecture: string;
  readonly effect?: boolean;
}
