import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { loadArchitecture } from '../declaration/index.ts';

import { checkFilesystem } from './index.ts';
import { RUNTIME } from './runtime-recipe.ts';

import type { Architecture, LoadedArchitecture } from '../declaration/index.ts';
import type { Runtime } from './runtime-recipe.ts';
import type { ReadonlyDeep } from 'type-fest';

const DEFAULT_ENTRYPOINTS = { api: 'index.ts' } as const;

export function moduleNode(entrypoints: Readonly<Record<string, string>> = DEFAULT_ENTRYPOINTS) {
  return {
    dependencies: [],
    entrypoints,
    intent: 'Implement one operation.',
    kind: 'module',
    layer: 'implementation',
    outside: [],
  } as const;
}

export function group(children: Readonly<Record<string, Architecture['source']>>) {
  return { children, intent: 'Organize independently owned modules.', kind: 'group' } as const;
}

async function writeInterfaces(architecture: LoadedArchitecture, write: (file: string) => Promise<void>) {
  for (const { module, path: modulePath } of architecture.modules) {
    for (const file of Object.values(module.entrypoints)) await write(path.join('src', modulePath, file));
  }
}

type FixtureOptions = ReadonlyDeep<{
  cleanup: (callback: () => Promise<void>) => void;
  runtime?: Runtime;
  source?: Architecture['source'];
}>;

async function createProject({
  cleanup,
  source = group({ one: moduleNode() }),
}: Pick<FixtureOptions, 'cleanup' | 'source'>) {
  const root = await mkdtemp(path.join(tmpdir(), 'architecture-filesystem-'));
  cleanup(async () => {
    await rm(root, { force: true, recursive: true });
  });

  async function write(file: string, code = 'export const value = 1;') {
    const destination = path.join(root, file);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, code);
  }

  const document = {
    layers: { implementation: { dependencies: [], intent: 'Implement operations.', role: 'implementation' } },
    source,
  };

  await write('architecture.json', JSON.stringify(document));
  const loaded = await loadArchitecture({ architecture: './architecture.json', tsconfigRootDir: root });
  await writeInterfaces(loaded, write);

  return { loaded, root, write };
}

export async function fixture(options: FixtureOptions) {
  const project = await createProject(options);

  return {
    ...project,
    async mkdir(file: string) {
      await mkdir(path.join(project.root, file), { recursive: true });
    },
    async remove(file: string) {
      await rm(path.join(project.root, file), { force: true, recursive: true });
    },
    async run() {
      return await checkFilesystem({ architecture: project.loaded, runtime: options.runtime ?? RUNTIME.NODE });
    },
    async writeFiles(suffix: string, count: number) {
      for (let index = 0; index < count; index += 1)
        await project.write(`src/one/operation-${String(index)}.${suffix}`);
    },
  };
}
