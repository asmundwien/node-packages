import { describe, expect, onTestFinished, test } from 'vitest';

import { declaration, fixture } from './fixture.ts';

import type { Module } from '../declaration/index.ts';

const packageFiles = {
  'node_modules/@scope/allowed/index.js': 'exports.value = 1;',
  'node_modules/@scope/allowed/package.json': JSON.stringify({
    main: './index.js',
    name: '@scope/allowed',
    version: '1.0.0',
  }),
  'node_modules/@scope/allowed/subpath.js': 'exports.value = 2;',
  'node_modules/allowed/index.js': 'exports.value = 1;',
  'node_modules/allowed/package.json': JSON.stringify({ main: './index.js', name: 'allowed', version: '1.0.0' }),
  'node_modules/allowed/subpath.js': 'exports.value = 2;',
};

describe('exact outside paths', () => {
  test.each([
    { origin: 'external', source: 'allowed', subpath: 'subpath' },
    { origin: 'external', source: '@scope/allowed', subpath: 'subpath' },
    { origin: 'core', source: 'node:fs', subpath: 'promises' },
  ] satisfies {
    origin: Module['outside'][number]['origin'];
    source: string;
    subpath: string;
  }[])('$source root permission excludes subpaths and vice versa', async ({ origin, source, subpath }) => {
    expect.hasAssertions();

    const outside = [
      { intent: 'Use the exact root.', internalPath: null, kind: 'value', origin, source },
    ] satisfies Module['outside'];

    const root = await fixture(onTestFinished, declaration({ outside }), packageFiles);

    await expect(root.lintRules(`import value from '${source}';`)).resolves.toStrictEqual([]);
    await expect(root.lintRules(`import value from '${source}/${subpath}';`)).resolves.toContain(
      'architecture-owner/dependencies',
    );

    const child = await fixture(
      onTestFinished,
      declaration({
        outside: [{ intent: 'Use the exact subpath.', internalPath: subpath, kind: 'value', origin, source }],
      }),
      packageFiles,
    );

    await expect(child.lintRules(`import value from '${source}/${subpath}';`)).resolves.toStrictEqual([]);
    await expect(child.lintRules(`import value from '${source}';`)).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('outside kind and test coverage', () => {
  test('outside type permission excludes values and literal dynamic imports', async () => {
    expect.hasAssertions();

    const project = await fixture(
      onTestFinished,
      declaration({
        outside: [
          {
            intent: 'Use native filesystem types.',
            internalPath: null,
            kind: 'type',
            origin: 'core',
            source: 'node:fs',
          },
        ],
      }),
    );

    await expect(project.lintRules("import type { Stats } from 'node:fs';")).resolves.toStrictEqual([]);
    await expect(project.lintRules("import fs from 'node:fs';")).resolves.toContain('architecture-owner/dependencies');
    await expect(project.lintRules("const fs = import('node:fs');")).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });

  test('files do not bypass exact outside declarations', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, declaration(), packageFiles);

    await expect(project.lintRules("import value from 'allowed';", 'src/one/index.test.ts')).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('syntax and code diagnostics', () => {
  test.each([
    'const name = "../two/index.ts"; import(name);',
    `const name = "index"; import(\`../two/\${name}.ts\`);`,
    'import("../two/" + "index.ts");',
    'import(123);',
    'const name = "../two/index.ts"; require(name);',
    `const name = "index"; require(\`../two/\${name}.ts\`);`,
    'import("../two/index.ts" as string);',
  ])('rejects unsupported computed or wrapped syntax %s', async (code) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(project.lintRules(code)).resolves.toContain('no-restricted-syntax');
  });

  test('fixture preserves ordinary native code diagnostics', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    const messages = await project.lintRules('const unused: string = "value";', 'src/one/index.ts', [
      { rules: { 'no-unused-vars': 'error' } },
    ]);

    expect(messages).toContain('no-unused-vars');
  });
});

describe('canonical core names', () => {
  test('canonical core declarations do not grant bare or other core sources', async () => {
    expect.hasAssertions();

    const project = await fixture(
      onTestFinished,
      declaration({
        outside: [
          {
            intent: 'Use the canonical filesystem target.',
            internalPath: null,
            kind: 'value',
            origin: 'core',
            source: 'node:fs',
          },
        ],
      }),
    );

    await expect(project.lintRules("import fs from 'fs';")).resolves.toContain('architecture-owner/dependencies');
    await expect(project.lintRules("import path from 'node:path';")).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('root module ownership', () => {
  test('a root module owns direct helpers without granting other outside targets', async () => {
    expect.hasAssertions();

    const document = declaration({
      outside: [
        { intent: 'Use the filesystem root.', internalPath: null, kind: 'value', origin: 'core', source: 'node:fs' },
        { intent: 'Use the package root.', internalPath: null, kind: 'value', origin: 'external', source: 'allowed' },
      ],
    });

    const architecture = {
      ...document,
      source: { ...document.source.children.one, dependencies: [] },
    } satisfies Parameters<typeof fixture>[1];

    const project = await fixture(onTestFinished, architecture, {
      ...packageFiles,
      'src/helper.ts': 'export const value = 1;',
      'src/index.ts': 'export const entry = 1;',
    });

    await expect(
      project.lintRules(
        "import { value } from './helper.ts'; import fs from 'node:fs'; import allowed from 'allowed';",
        'src/index.ts',
      ),
    ).resolves.toStrictEqual([]);
    await expect(project.lintRules("import { value } from './helper.ts';", 'src/index.test.ts')).resolves.toStrictEqual(
      [],
    );
    await expect(project.lintRules("import path from 'node:path';", 'src/index.ts')).resolves.toContain(
      'architecture-owner/dependencies',
    );
    await expect(project.lintRules("import value from 'allowed/subpath';", 'src/index.ts')).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});
