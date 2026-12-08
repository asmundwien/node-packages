import { ESLint } from 'eslint';
import { parser } from 'typescript-eslint';
import { describe, expect, onTestFinished, test } from 'vitest';

import { fixture, group, moduleNode } from './fixture.ts';
import { filesystemConfig, RUNTIME } from './index.ts';

import type { FilesystemResult } from './index.ts';
import type { ReadonlyDeep } from 'type-fest';

function diagnostics(result: ReadonlyDeep<FilesystemResult>) {
  const lintMessages = result.structure.flatMap(({ messages }) => messages);

  return lintMessages.map(({ message }) => message).join('\n') + result.counts.stderr;
}

describe('complete source contents', () => {
  test.each([
    'src/unowned.ts',
    'src/one/readme.txt',
    'src/one/LICENSE',
    'src/one/policy.options.ts',
    'src/one/policy·options.ts',
    'src/one/.hidden.ts',
    'src/one/helper/index.ts',
    'src/one/node_modules/private/index.ts',
    'src/one/.git/private.ts',
  ])('rejects unsupported unimported content %s', async (file) => {
    const project = await fixture({ cleanup: onTestFinished });
    await project.write(file);
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(diagnostics(result)).not.toBe('');
  });
});

describe('required source directories', () => {
  test.each([
    'src/one/helpers',
    'src/extra',
    'src/one-extra',
    'src/prefix-one',
    'src/one/.empty',
    'src/one/node_modules',
  ])('rejects empty undeclared directory %s', async (file) => {
    const project = await fixture({ cleanup: onTestFinished });
    await project.mkdir(file);
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(result.counts.stderr).toContain('.dir');
  });

  test.each(['src/one', 'src/one/index.ts', 'src'])('rejects missing required source %s', async (file) => {
    const project = await fixture({ cleanup: onTestFinished });
    await project.remove(file);
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(diagnostics(result)).toContain('index.ts');
  });
});

describe('declared groups and interfaces', () => {
  test('accepts a compliant declared split without architectural approval input', async () => {
    const operations = group({ read: moduleNode(), write: moduleNode() });
    const source = group({ operations });
    const project = await fixture({ cleanup: onTestFinished, source });

    await expect(project.run()).resolves.toMatchObject({ ok: true });
  });

  test('requires all interfaces when the source tree contains no files', async () => {
    const source = group({ one: moduleNode(), two: moduleNode({ api: 'public.ts' }) });
    const project = await fixture({ cleanup: onTestFinished, source });
    await project.remove('src/one/index.ts');
    await project.remove('src/two/public.ts');
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(diagnostics(result)).toContain('one/index.ts');
    expect(diagnostics(result)).toContain('two/public.ts');
  });
});

describe('required source interfaces', () => {
  test('rejects a missing group when another module remains lintable', async () => {
    const nested = group({ two: moduleNode() });
    const source = group({ nested, one: moduleNode() });
    const project = await fixture({ cleanup: onTestFinished, source });
    await project.remove('src/nested');
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(result.counts.stderr).toContain('nested');
  });

  test('requires a second interface in a nonempty module', async () => {
    const source = group({ one: moduleNode({ api: 'index.ts', options: 'options.ts' }) });
    const project = await fixture({ cleanup: onTestFinished, source });
    await project.remove('src/one/options.ts');
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(diagnostics(result)).toContain('options.ts');
  });
});

describe('fresh authoritative filesystem runs', () => {
  test('observes added and removed files and empty directories', async () => {
    const project = await fixture({ cleanup: onTestFinished });

    await expect(project.run()).resolves.toMatchObject({ ok: true });

    await project.write('src/rogue.ts');

    await expect(project.run()).resolves.toMatchObject({ ok: false });

    await project.remove('src/rogue.ts');
    await project.mkdir('src/one/helpers');

    await expect(project.run()).resolves.toMatchObject({ ok: false });

    await project.remove('src/one/helpers');

    await expect(project.run()).resolves.toMatchObject({ ok: true });
  });

  test('accepts a root module but rejects a nested directory', async () => {
    const project = await fixture({ cleanup: onTestFinished, source: moduleNode() });

    await expect(project.run()).resolves.toMatchObject({ ok: true });

    await project.mkdir('src/helpers');

    await expect(project.run()).resolves.toMatchObject({ ok: false });
  });
});

describe('structural parser isolation', () => {
  test('keeps public filesystem configuration separate from code diagnostics', async () => {
    const project = await fixture({ cleanup: onTestFinished });
    await project.write('src/one/index.ts', 'const value: number = 1;\ndebugger;\nexport { value };');

    const structural = new ESLint({
      cwd: project.root,
      overrideConfig: filesystemConfig({ architecture: project.loaded, runtime: RUNTIME.NODE }),
      overrideConfigFile: true,
    });

    const structure = await structural.lintFiles(['src/**']);

    const code = new ESLint({
      cwd: project.root,
      overrideConfig: [{ files: ['src/**/*.ts'], languageOptions: { parser }, rules: { 'no-debugger': 'error' } }],
      overrideConfigFile: true,
    });

    const results = await code.lintFiles(['src/**']);

    expect(structure.flatMap(({ messages }) => messages)).toStrictEqual([]);
    expect(results.flatMap(({ messages }) => messages).map(({ ruleId }) => ruleId)).toContain('no-debugger');
  });
});
