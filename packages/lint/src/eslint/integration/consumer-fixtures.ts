import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { ESLint } from 'eslint';

import { setup } from '../index.ts';

import type { Linter } from 'eslint';

export async function lintConsumer(code: string, hasEffect = false): Promise<Linter.LintMessage[]> {
  const directory = await mkdtemp(path.join(tmpdir(), 'lint-consumer-'));

  try {
    const filename = path.join(directory, 'source.ts');

    await writeFile(path.join(directory, 'tsconfig.json'), JSON.stringify({
      compilerOptions: { module: 'NodeNext', noEmit: true, strict: true, target: 'ESNext' },
      include: ['source.ts'],
    }));
    await writeFile(filename, code);

    const eslint = new ESLint({
      cwd: directory,
      overrideConfig: setup({ effect: hasEffect, runtime: 'generic', tsconfigRootDir: directory }),
      overrideConfigFile: true,
    });

    const [result] = await eslint.lintFiles([filename]);

    assert.ok(result !== undefined);
    assert.equal(result.fatalErrorCount, 0, JSON.stringify(result.messages));

    return result.messages;
  } finally {
    await rm(directory, { force: true, recursive: true });
  }
}

const packageRoot = path.resolve(import.meta.dirname, '../../..');

export async function lintRepeatedConsumer(): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), 'lint-reparse-'));

  try {
    await writeFile(path.join(directory, 'package.json'), JSON.stringify({ dependencies: { vitest: '*' }, type: 'module' }));
    await writeFile(path.join(directory, 'tsconfig.json'), JSON.stringify({
      compilerOptions: { module: 'NodeNext', noEmit: true, strict: true, target: 'ES2025' },
      include: ['source.ts'],
    }));
    await writeFile(path.join(directory, 'source.ts'), 'import { vi } from "vitest";\n\nexport const mock = vi.fn();\n');
    await symlink(path.join(packageRoot, 'node_modules'), path.join(directory, 'node_modules'), 'junction');

    const { promise, reject, resolve } = Promise.withResolvers<string>();

    execFile(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { ESLint } from 'eslint';
      import { setup } from './src/eslint/index.ts';
      process.env.CI = 'true';
      process.env.TSESTREE_SINGLE_RUN = 'true';
      const directory = ${JSON.stringify(directory)};
      const eslint = new ESLint({
        cwd: directory,
        overrideConfigFile: true,
        overrideConfig: setup({ runtime: 'node', tsconfigRootDir: directory }),
      });
      for (let pass = 0; pass < 2; pass++) {
        const [result] = await eslint.lintFiles(['source.ts']);
        assert.ok(result);
        console.log(JSON.stringify(result.messages));
      }
    `], { cwd: packageRoot, timeout: 15_000 }, (error, output) => {
      if (error !== null) {
        reject(error);

        return;
      }

      resolve(output);
    });

    return await promise;
  } finally {
    await rm(directory, { force: true, recursive: true });
  }
}
