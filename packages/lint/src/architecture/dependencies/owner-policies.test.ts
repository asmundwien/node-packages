import { describe, expect, onTestFinished, test } from 'vitest';

import { declaration, fixture } from './fixture.ts';

const privateImports = [
  "import { secret } from '../two/private.ts';",
  "import type { Private } from '../two/private.ts';",
  "type Private = import('../two/private.ts').Private;",
  "export { secret } from '../two/private.ts';",
  "export type { Private } from '../two/private.ts';",
  "const value = import('../two/private.ts');",
  'const value = import(`../two/private.ts`);',
  "const value = require('../two/private.ts');",
];

describe('module interface privacy', () => {
  test.each(privateImports)('rejects private production imports %s', async (code) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(project.lintRules(code)).resolves.toContain('architecture-owner/dependencies');
  });

  test.each(privateImports)('rejects private test imports %s', async (code) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(project.lintRules(code, 'src/one/index.test.ts')).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('declared public entrypoints', () => {
  test.each([
    "import { value } from '../two/index.ts';",
    "import type { Public } from '../two/index.ts';",
    "type Public = import('../two/index.ts').Public;",
    "const value = import('../two/index.ts');",
    'const value = import(`../two/index.ts`);',
  ])('allows declared interface imports %s', async (code) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(project.lintRules(code)).resolves.toStrictEqual([]);
  });
});

describe('dependency import kinds', () => {
  test('a type grant does not permit a value or literal dynamic import', async () => {
    expect.hasAssertions();

    const project = await fixture(
      onTestFinished,
      declaration({ dependencies: [{ entrypoint: 'api', intent: 'Use public types.', kind: 'type', module: 'two' }] }),
    );

    await expect(project.lintRules("import type { Public } from '../two/index.ts';")).resolves.toStrictEqual([]);
    await expect(project.lintRules("import { value } from '../two/index.ts';")).resolves.toContain(
      'architecture-owner/dependencies',
    );
    await expect(project.lintRules("const value = import('../two/index.ts');")).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });

  test('a value grant does not permit a type import', async () => {
    expect.hasAssertions();

    const project = await fixture(
      onTestFinished,
      declaration({
        dependencies: [{ entrypoint: 'api', intent: 'Use runtime values.', kind: 'value', module: 'two' }],
      }),
    );

    await expect(project.lintRules("import type { Public } from '../two/index.ts';")).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('local ownership coverage', () => {
  test('same-module imports remain private to their owner', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(
      project.lintRules("import { secret } from './private.ts';", 'src/two/index.ts'),
    ).resolves.toStrictEqual([]);
  });

  test('rejects unknown unimported source files and unresolved local targets', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);

    await expect(project.lintRules('export const unknown = 1;', 'src/undeclared.ts')).resolves.toContain(
      'architecture-owner/no-unknown-files',
    );

    const messages = await project.lintRules("import { absent } from './absent.ts';");

    expect(messages).toContain('architecture-owner/no-unknown-dependencies');
  });
});

describe('nested module interfaces', () => {
  test('nested declared leaf splits retain literal interface privacy', async () => {
    expect.hasAssertions();

    const document = declaration();

    const architecture = {
      ...document,
      source: {
        ...document.source,
        children: {
          one: {
            ...document.source.children.one,
            dependencies: [
              { entrypoint: 'api', intent: 'Consume the split module API.', kind: 'value', module: 'platform/two' },
            ],
          },
          platform: {
            children: { two: document.source.children.two },
            intent: 'Group platform modules.',
            kind: 'group',
          },
        },
      },
    } satisfies Parameters<typeof fixture>[1];

    const project = await fixture(onTestFinished, architecture, {
      'src/platform/two/index.ts': 'export const value = 1;',
      'src/platform/two/private.ts': 'export const secret = 2;',
    });

    await expect(project.lintRules("import { value } from '../platform/two/index.ts';")).resolves.toStrictEqual([]);
    await expect(project.lintRules("import { secret } from '../platform/two/private.ts';")).resolves.toContain(
      'architecture-owner/dependencies',
    );
  });
});

describe('TypeScript alias privacy', () => {
  test('typeScript aliases cannot bypass public interfaces for values, types, or dynamic imports', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished);
    await project.write(
      'tsconfig.json',
      JSON.stringify({
        compilerOptions: {
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          noEmit: true,
          paths: { '#library/*': ['./src/two/*'] },
          target: 'ESNext',
        },
        include: ['src'],
      }),
    );

    await expect(project.lintRules("import { value } from '#library/index.ts';")).resolves.toStrictEqual([]);

    for (const code of [
      "import { secret } from '#library/private.ts';",
      "import type { Private } from '#library/private.ts';",
      "const value = import('#library/private.ts');",
    ]) {
      await expect(project.lintRules(code)).resolves.toContain('architecture-owner/dependencies');
    }
  });
});
