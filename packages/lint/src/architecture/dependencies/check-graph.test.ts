import { describe, expect, onTestFinished, test } from 'vitest';

import { checkGraph } from './check-graph.ts';
import { fixture } from './fixture.ts';

const cycles = [
  {
    name: 'value',
    one: "import { value } from '../two/index.ts'; export const caller = value;",
    two: "import { caller } from '../one/index.ts'; export const value = caller;",
  },
  {
    name: 'type',
    one: "import type { Two } from '../two/index.ts'; export type One = { two: Two };",
    two: "import type { One } from '../one/index.ts'; export type Two = { one: One };",
  },
  {
    name: 'mixed type and value',
    one: "import type { Two } from '../two/index.ts'; export const caller = 1; export type One = Two;",
    two: "import { caller } from '../one/index.ts'; export type Two = typeof caller;",
  },
];

describe('cycles and unresolved imports', () => {
  test.each(cycles)('rejects $name cycles', async ({ one, two }) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, { 'src/one/index.ts': one, 'src/two/index.ts': two });

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-cycles'),
    );
  });

  test.each([
    "import './absent.ts';",
    "import type { Missing } from './absent.ts';",
    "const value = import('./absent.ts');",
    'const value = import(`./absent.ts`);',
    "const value = require('./absent.ts');",
    "import value from 'missing-package';",
  ])('rejects unresolved %s', async (code) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, { 'src/one/index.ts': code });

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-unresolved'),
    );
  });
});

describe('orphan source coverage', () => {
  test('analyzes orphan files rather than only public entrypoints', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, { 'src/one/orphan.ts': "import './absent.ts';" });

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-unresolved'),
    );
  });
});

describe('undeclared outside packages', () => {
  test('checks installed undeclared packages without following their implementation', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, {
      'node_modules/undeclared/index.js': "require('./broken-internal.js'); module.exports = 1;",
      'node_modules/undeclared/package.json': JSON.stringify({
        main: './index.js',
        name: 'undeclared',
        version: '1.0.0',
      }),
      'src/one/index.ts': "import value from 'undeclared';",
    });

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-unclassified-dependencies'),
    );
  });
});

describe('declared outside packages', () => {
  test('declared outside targets pass without following broken package implementation', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, {
      'node_modules/allowed/index.js': "require('./broken-internal.js'); module.exports = 1;",
      'node_modules/allowed/package.json': JSON.stringify({ main: './index.js', name: 'allowed', version: '1.0.0' }),
      'src/one/index.ts': "import value from 'allowed'; import fs from 'node:fs/promises';",
    });

    await expect(checkGraph({ tsconfigRootDir: project.root })).resolves.toBeUndefined();
  });
});

describe('fresh project graph extraction', () => {
  test('uses project aliases and observes source edits on a fresh check', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, {
      'src/one/index.ts': "import { value } from '#library';",
    });

    await project.write(
      'tsconfig.json',
      JSON.stringify({
        compilerOptions: {
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          noEmit: true,
          paths: { '#library': ['./src/two/index.ts'] },
          target: 'ESNext',
        },
        include: ['src'],
      }),
    );

    await expect(checkGraph({ tsconfigRootDir: project.root })).resolves.toBeUndefined();

    await project.write('src/one/index.ts', "import './new-missing.ts';");

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-unresolved'),
    );
  });
});

describe('conditional export resolution', () => {
  test('resolves conditional package exports for runtime and type imports', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, undefined, {
      'node_modules/allowed/package.json': JSON.stringify({
        exports: { './subpath': { import: './subpath.js', types: './subpath.d.ts' } },
        name: 'allowed',
        type: 'module',
        version: '1.0.0',
      }),
      'node_modules/allowed/subpath.d.ts': 'export declare const value: string; export type Public = string;',
      'node_modules/allowed/subpath.js': 'export const value = "public";',
      'src/one/index.ts':
        "import { value } from 'allowed/subpath'; import type { Public } from 'allowed/subpath'; export const result = value;",
    });

    await expect(checkGraph({ tsconfigRootDir: project.root })).resolves.toBeUndefined();

    await project.write('src/one/index.ts', "import 'allowed/private';");

    await expect(checkGraph({ tsconfigRootDir: project.root })).rejects.toHaveProperty(
      'cause',
      expect.stringContaining('architecture/no-unresolved'),
    );
  });
});
