import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { lsLintConfig } from './projection.ts';
import { runEngines } from './run-engines.ts';

import type { FilesystemOptions } from './projection.ts';
import type { FilesystemResult } from './run-engines.ts';

export { filesystemConfig } from './config.ts';

export { filesystemPolicy, RUNTIME, runtimeRecipe } from './runtime-recipe.ts';

export type { FilesystemResult } from './run-engines.ts';

export type { FilesystemOptions } from './projection.ts';

export type { Runtime } from './runtime-recipe.ts';

export async function checkFilesystem(options: FilesystemOptions): Promise<FilesystemResult> {
  const workdir = await mkdtemp(path.join(tmpdir(), 'architecture-filesystem-'));

  try {
    const configPath = path.join(workdir, 'ls-lint.yml');
    await writeFile(configPath, JSON.stringify(lsLintConfig(options)));
    const { structure, counts } = await runEngines(options, workdir);

    return {
      counts,
      ok:
        counts.exitCode === 0 &&
        structure.every(({ errorCount, warningCount }) => errorCount === 0 && warningCount === 0),
      structure,
    };
  } finally {
    await rm(workdir, { force: true, recursive: true });
  }
}
