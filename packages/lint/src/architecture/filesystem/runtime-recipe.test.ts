import { describe, expect, onTestFinished, test } from 'vitest';

import { fixture, group, moduleNode } from './fixture.ts';
import { RUNTIME } from './index.ts';

describe.each([RUNTIME.NODE, RUNTIME.GENERIC])('%s suffix budgets', (runtime) => {
  test('allows ten ordinary implementations and ten tests together', async () => {
    const project = await fixture({ cleanup: onTestFinished, runtime });
    await project.writeFiles('ts', 9);
    await project.writeFiles('test.ts', 10);

    await expect(project.run()).resolves.toMatchObject({ ok: true });
  });

  test.each([
    ['ts', 9, '1-10'],
    ['test.ts', 10, '0-10'],
  ] as const)('rejects the eleventh %s file', async (suffix, count, range) => {
    const project = await fixture({ cleanup: onTestFinished, runtime });
    await project.writeFiles(suffix, count);
    await project.write(`src/one/eleventh.${suffix}`);
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(result.counts.stderr).toContain(`\`.${suffix}\` rules: exists:${range} (found 11)`);
  });
});

describe('protected React suffix budgets', () => {
  test.each(['ts', 'tsx', 'test.ts', 'test.tsx'])('rejects the sixth %s file', async (suffix) => {
    const source = group({ one: moduleNode({ api: 'index.tsx' }) });
    const project = await fixture({ cleanup: onTestFinished, runtime: RUNTIME.REACT, source });
    await project.writeFiles(suffix, suffix === 'tsx' ? 4 : 5);

    await expect(project.run()).resolves.toMatchObject({ ok: true });

    await project.write(`src/one/sixth.${suffix}`);
    const result = await project.run();

    expect(result.ok).toBe(false);
    expect(result.counts.stderr).toContain(`\`.${suffix}\` rules: exists:0-5 (found 6)`);
  });

  test('allows five files in each distinct React bucket', async () => {
    const source = group({ one: moduleNode({ api: 'index.tsx' }) });
    const project = await fixture({ cleanup: onTestFinished, runtime: RUNTIME.REACT, source });

    for (const suffix of ['ts', 'tsx', 'test.ts', 'test.tsx'])
      await project.writeFiles(suffix, suffix === 'tsx' ? 4 : 5);

    await expect(project.run()).resolves.toMatchObject({ ok: true });
  });
});

describe('runtime interface selection', () => {
  test('does not silently widen Node to permit JSX interfaces', async () => {
    const source = group({ one: moduleNode({ api: 'index.tsx' }) });
    const project = await fixture({ cleanup: onTestFinished, source });

    await expect(project.run()).rejects.toThrow('React runtime recipe');
  });
});
