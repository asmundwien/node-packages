import { describe, expect, onTestFinished, test } from 'vitest';

import { declaration, fixture } from './fixture.ts';

import type { Layer } from '../declaration/index.ts';

describe('owner layer and role intersection', () => {
  test.each([
    { architecture: declaration({ layerDependencies: [] }), name: 'layer', rule: 'architecture-layer/dependencies' },
    {
      architecture: declaration({ callerRole: 'implementation', targetRole: 'policy' }),
      name: 'role',
      rule: 'architecture-role/dependencies',
    },
    {
      architecture: declaration({ targetRole: 'orchestration' }),
      name: 'policy-to-orchestration role',
      rule: 'architecture-role/dependencies',
    },
  ])('owner grants cannot cancel forbidden $name edges', async ({ architecture, rule }) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, architecture);
    const messages = await project.lintRules("import { value } from '../two/index.ts';");

    expect(messages).toContain(rule);
    expect(messages).not.toContain('architecture-owner/dependencies');
  });

  test('a role grant cannot cancel a forbidden layer edge', async () => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, declaration({ callerRole: 'orchestration', layerDependencies: [] }));
    const messages = await project.lintRules("import { value } from '../two/index.ts';");

    expect(messages).toContain('architecture-layer/dependencies');
    expect(messages).not.toContain('architecture-role/dependencies');
  });
});

describe('protected role permissions', () => {
  test.each([
    { caller: 'implementation', target: 'implementation' },
    { caller: 'policy', target: 'policy' },
    { caller: 'orchestration', target: 'implementation' },
    { caller: 'orchestration', target: 'policy' },
    { caller: 'orchestration', target: 'orchestration' },
  ] satisfies {
    caller: Layer['role'];
    target: Layer['role'];
  }[])('permits protected $caller to $target role edges when owner and layer permit', async ({ caller, target }) => {
    expect.hasAssertions();

    const project = await fixture(onTestFinished, declaration({ callerRole: caller, targetRole: target }));

    await expect(project.lintRules("import { value } from '../two/index.ts';")).resolves.toStrictEqual([]);
  });
});

describe('explicit same-layer edges', () => {
  test('cross-module same-layer imports require an explicit layer edge', async () => {
    expect.hasAssertions();

    const document = declaration({ layerDependencies: [] });

    const architecture = {
      ...document,
      source: {
        ...document.source,
        children: { ...document.source.children, two: { ...document.source.children.two, layer: 'caller' } },
      },
    };

    const project = await fixture(onTestFinished, architecture);
    const messages = await project.lintRules("import { value } from '../two/index.ts';");

    expect(messages).toContain('architecture-layer/dependencies');
    expect(messages).not.toContain('architecture-owner/dependencies');
  });
});

describe('unused layer declarations', () => {
  test('unused constructor layer does not disrupt native dependency configuration', async () => {
    expect.hasAssertions();

    const document = declaration();

    const architecture = {
      ...document,
      layers: {
        ...document.layers,
        constructor: { dependencies: [], intent: 'Reserve an unused layer.', role: 'implementation' as const },
      },
    } satisfies Parameters<typeof fixture>[1];

    const project = await fixture(onTestFinished, architecture);

    await expect(project.lintRules("import { value } from '../two/index.ts';")).resolves.toStrictEqual([]);
  });
});
