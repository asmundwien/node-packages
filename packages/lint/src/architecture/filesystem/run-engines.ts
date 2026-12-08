import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';

import { filesystemConfig } from './config.ts';

import type { FilesystemOptions } from './projection.ts';

export type CountResult = Readonly<{ exitCode: number; stderr: string; stdout: string }>;

export type FilesystemResult = Readonly<{ counts: CountResult; ok: boolean; structure: ESLint.LintResult[] }>;

async function runCounts(configPath: string, sourceRoot: string) {
  const output = { stderr: '', stdout: '' };

  const child = spawn(process.execPath, [
    fileURLToPath(import.meta.resolve('@ls-lint/ls-lint')),
    '-config',
    configPath,
    '-workdir',
    sourceRoot,
  ]);

  const completion = Promise.withResolvers<CountResult>();
  child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
    output.stdout += chunk;
  });
  child.stderr.setEncoding('utf8').on('data', (chunk: string) => {
    output.stderr += chunk;
  });
  child.once('error', completion.reject);
  child.once('close', (exitCode) => {
    completion.resolve({ exitCode: exitCode ?? 1, ...output });
  });

  return await completion.promise;
}

function parseEngineError(cause: unknown) {
  return Error.isError(cause) ? cause : new Error('Architecture engine failed.', { cause });
}

async function runStructure(options: FilesystemOptions, cacheLocation: string) {
  const eslint = new ESLint({
    cache: false,
    cwd: options.architecture.tsconfigRootDir,
    errorOnUnmatchedPattern: false,
    ignore: false,
    overrideConfig: [...filesystemConfig(options), { settings: { 'project-structure/cache-location': cacheLocation } }],
    overrideConfigFile: true,
  });

  const results = await eslint.lintFiles(['src/**']);
  const filePath = path.join(options.architecture.tsconfigRootDir, 'src', options.architecture.firstInterface);

  return [...results, ...(await eslint.lintText('', { filePath }))];
}

export async function runEngines(options: FilesystemOptions, workdir: string) {
  const [structure, counts] = await Promise.allSettled([
    runStructure(options, workdir),
    runCounts(path.join(workdir, 'ls-lint.yml'), path.join(options.architecture.tsconfigRootDir, 'src')),
  ]);

  if (structure.status === 'rejected') throw parseEngineError(structure.reason);

  if (counts.status === 'rejected') throw parseEngineError(counts.reason);

  return { counts: counts.value, structure: structure.value };
}
