import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { ESLint } from 'eslint';
import { parser } from 'typescript-eslint';

import { loadArchitecture } from '../declaration/index.ts';

import { architectureConfig } from './config.ts';

import type { Architecture, Layer, LoadedArchitecture, Module } from '../declaration/index.ts';
import type { Linter } from 'eslint';

function moduleNode({
  layer,
  intent,
  dependencies = [],
  outside = [],
}: Readonly<Pick<Module, 'layer' | 'intent'> & Partial<Pick<Module, 'dependencies' | 'outside'>>>): Module {
  return { dependencies, entrypoints: { api: 'index.ts' }, intent, kind: 'module', layer, outside };
}

function fixtureLayers({
  callerRole,
  targetRole,
  layerDependencies,
}: Readonly<{
  callerRole: Layer['role'];
  targetRole: Layer['role'];
  layerDependencies: Layer['dependencies'];
}>) {
  return {
    caller: { dependencies: layerDependencies, intent: 'Own caller behavior.', role: callerRole },
    library: { dependencies: [], intent: 'Own shared behavior.', role: targetRole },
  };
}

const defaultFiles = {
  'package.json': JSON.stringify({
    dependencies: { '@scope/allowed': '1.0.0', allowed: '1.0.0' },
    name: 'native-architecture-fixture',
    type: 'module',
  }),
  'src/one/index.ts': 'export const caller = 1;',
  'src/two/index.ts': 'export const value = 1; export type Public = string;',
  'src/two/private.ts': 'export const secret = 2; export type Private = number;',
  'tsconfig.json': JSON.stringify({
    compilerOptions: {
      allowImportingTsExtensions: true,
      module: 'NodeNext',
      moduleResolution: 'NodeNext',
      noEmit: true,
      target: 'ESNext',
    },
    include: ['src'],
  }),
};

function fixtureWriter(root: string) {
  return async (name: string, content: string) => {
    const destination = path.join(root, name);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, content);
  };
}

function lintFixture(architecture: LoadedArchitecture) {
  return async (code: string, file = 'src/one/index.ts', extra: readonly Linter.Config[] = []) => {
    const root = architecture.tsconfigRootDir;

    const eslint = new ESLint({
      cwd: root,
      overrideConfig: [
        { files: ['src/**/*.{ts,tsx}'], languageOptions: { parser } },
        ...architectureConfig({ architecture, tsconfigRootDir: root }),
        ...extra,
      ],
      overrideConfigFile: true,
    });

    const results = await eslint.lintText(code, { filePath: path.join(root, file) });

    return results.flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId));
  };
}

export function declaration({
  callerRole = 'policy',
  targetRole = 'implementation',
  layerDependencies = ['library'],
  dependencies = [
    { entrypoint: 'api', intent: 'Consume the public API.', kind: 'value', module: 'two' },
    { entrypoint: 'api', intent: 'Consume the public API types.', kind: 'type', module: 'two' },
  ],
  outside = [],
}: {
  callerRole?: Layer['role'];
  targetRole?: Layer['role'];
  layerDependencies?: Layer['dependencies'];
  dependencies?: Module['dependencies'];
  outside?: Module['outside'];
} = {}) {
  return {
    layers: fixtureLayers({ callerRole, layerDependencies, targetRole }),
    source: {
      children: {
        one: moduleNode({ dependencies, intent: 'Own the consuming operation.', layer: 'caller', outside }),
        two: moduleNode({ intent: 'Own the public library.', layer: 'library' }),
      },
      intent: 'Organize modules.',
      kind: 'group',
    },
  } satisfies Architecture;
}

export async function fixture(
  onFinished: (cleanup: () => Promise<void>) => void,
  architecture: Architecture = declaration(),
  files: Readonly<Record<string, string>> = {},
) {
  const temporary = await mkdtemp(path.join(os.tmpdir(), 'architecture-dependencies-'));
  const root = await realpath(temporary);
  onFinished(async () => {
    await rm(root, { force: true, recursive: true });
  });
  const write = fixtureWriter(root);
  await write('architecture.json', JSON.stringify(architecture));

  for (const [name, content] of Object.entries(defaultFiles)) await write(name, content);

  for (const [name, content] of Object.entries(files)) await write(name, content);
  const loaded = await loadArchitecture({ architecture: './architecture.json', tsconfigRootDir: root });

  return { lintRules: lintFixture(loaded), loaded, root, write };
}
