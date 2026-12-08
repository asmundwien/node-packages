import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, onTestFinished, test } from 'vitest';

import { declaration, moduleNode } from './fixture.ts';
import { loadArchitecture } from './index.ts';

describe('authoritative declaration loading', () => {
  test('resolves declarations relative to the compiler root', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'architecture-loader-'));
    onTestFinished(async () => {
      await rm(root, { force: true, recursive: true });
    });
    const destination = path.join(root, 'tooling', 'architecture.json');
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, JSON.stringify(declaration()));
    const loaded = await loadArchitecture({ architecture: './tooling/architecture.json', tsconfigRootDir: root });

    expect(loaded.architecturePath).toBe(destination);
    expect(loaded.tsconfigRootDir).toBe(root);
  });

  test('rejects authority-bearing fields read from a real declaration file', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'architecture-loader-'));
    onTestFinished(async () => {
      await rm(root, { force: true, recursive: true });
    });
    const document = { ...declaration(), $schema: 'https://example.invalid/permissive.json', ignores: ['src/**'] };
    await writeFile(path.join(root, 'architecture.json'), JSON.stringify(document));

    await expect(loadArchitecture({ architecture: './architecture.json', tsconfigRootDir: root })).rejects.toThrow(
      'Invalid architecture',
    );
  });
});

describe('fresh declaration reads', () => {
  test('observes a changed declaration on the next load', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'architecture-loader-'));
    onTestFinished(async () => {
      await rm(root, { force: true, recursive: true });
    });
    const options = { architecture: './architecture.json', tsconfigRootDir: root };
    await writeFile(path.join(root, 'architecture.json'), JSON.stringify(declaration()));
    const first = await loadArchitecture(options);
    const source = moduleNode({ intent: 'Own the revised operation.' });
    await writeFile(path.join(root, 'architecture.json'), JSON.stringify(declaration(source)));
    const second = await loadArchitecture(options);

    expect(first.modules.map(({ module }) => module.intent)).toStrictEqual(['Own the declared operation.']);
    expect(second.modules.map(({ module }) => module.intent)).toStrictEqual(['Own the revised operation.']);
  });
});
