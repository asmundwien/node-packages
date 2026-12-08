import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { explainArchitecture } from './explain-architecture.ts';

import type { ProtectedPolicy } from '../../eslint/configuration/policy-options.ts';
import type { SetupOptions } from '../../eslint/configuration/setup-options.ts';

const layer = { dependencies: [], intent: 'Compute owned results.', role: 'implementation' } as const;

const module = {
  dependencies: [],
  entrypoints: { prices: 'index.ts' },
  intent: 'Compute prices.',
  kind: 'module',
  layer: 'core',
  outside: [],
} as const;

const declaration = {
  layers: { core: layer },
  source: { children: { core: module }, intent: 'Own source modules.', kind: 'group' },
} as const;

const rootDeclaration = { layers: declaration.layers, source: module } as const;

const cases = [
  {
    declaration,
    expected: { owner: 'core', ownership: 'declared', responsibility: 'Compute prices.', selectedInterface: 'prices' },
    file: 'src/core/index.ts',
  },
  {
    declaration: rootDeclaration,
    expected: { owner: '', ownership: 'declared', selectedInterface: 'prices' },
    file: 'src/index.ts',
  },
  { declaration, expected: { ownership: 'undeclared' }, file: 'src/core-extra/index.ts' },
] as const;

const policy = {
  exceptions: {
    'src/core/index.ts': {
      'max-statements': {
        configuration: ['error', 12],
        explanation: 'Twelve statements bound the reviewed price calculation.',
        kind: 'relax',
        purposes: ['architectural-prevention'],
        reason: 'scope',
      },
    },
  },
} satisfies ProtectedPolicy;

describe('architecture explanations', () => {
  let root: string;

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'architecture-explain-'));
  });

  afterEach(async () => {
    await rm(root, { force: true, recursive: true });
  });

  function options(): SetupOptions {
    return { architecture: './architecture.json', runtime: 'node', tsconfigRootDir: root };
  }

  test.each(cases)('reports ownership before $file exists', async ({ declaration: document, expected, file }) => {
    await writeFile(path.join(root, 'architecture.json'), JSON.stringify(document));

    await expect(explainArchitecture({ file, options: options() })).resolves.toMatchObject(expected);
  });

  test('reports exact approved exceptions without granting them to future files', async () => {
    await writeFile(path.join(root, 'architecture.json'), JSON.stringify(declaration));
    const current = await explainArchitecture({ file: 'src/core/index.ts', options: options(), policy });
    const future = await explainArchitecture({ file: 'src/core/future.ts', options: options(), policy });

    expect(current.approvedExceptions).toStrictEqual(policy.exceptions['src/core/index.ts']);
    expect(future.approvedExceptions).toStrictEqual({});
  });
});
