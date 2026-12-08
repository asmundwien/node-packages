import { describe, expect, test } from 'vitest';

import { declaration, moduleNode } from './fixture.ts';
import { parseArchitecture } from './index.ts';

import type { JsonObject, JsonValue, ReadonlyDeep } from 'type-fest';

function group(children: ReadonlyDeep<JsonObject>) {
  return { children, intent: 'Organize independently owned modules.', kind: 'group' };
}

function nestedGroups(names: readonly string[]) {
  let source: ReadonlyDeep<JsonValue> = moduleNode();

  for (const name of names.toReversed()) source = group({ [name]: source });

  return group({ root: source });
}

const dependency = { entrypoint: 'api', intent: 'Consume the public API.', kind: 'value', module: 'two' };

const outsideRoot = {
  intent: 'Use native types.',
  internalPath: null,
  kind: 'value',
  origin: 'external',
  source: 'eslint',
};

const invalidIdentities = [
  [moduleNode({ layer: 'unknown' }), 'unknown layer'],
  [group({ one: moduleNode({ dependencies: [{ ...dependency, module: 'missing' }] }) }), 'unknown module'],
  [
    group({ one: moduleNode({ dependencies: [{ ...dependency, entrypoint: 'private' }] }), two: moduleNode() }),
    'unknown entrypoint',
  ],
  [moduleNode({ entrypoints: { api: 'index.ts', second: 'index.ts' } }), 'duplicate entrypoint files'],
  [group({ one: moduleNode({ dependencies: [dependency, dependency] }), two: moduleNode() }), 'duplicate dependencies'],
  [moduleNode({ outside: [outsideRoot, { ...outsideRoot }] }), 'duplicate outside dependencies'],
  [
    moduleNode({
      outside: [
        { intent: 'Read a file.', internalPath: null, kind: 'value', origin: 'core', source: 'node:not_a_builtin' },
      ],
    }),
    'unknown core source',
  ],
] as const;

describe('canonical ownership identities', () => {
  test('flattens root and nested groups using src-relative paths', () => {
    const nested = group({ child: moduleNode() });
    const source = group({ nested, one: moduleNode({ dependencies: [dependency] }), two: moduleNode() });
    const document = declaration(source);
    const loaded = parseArchitecture(document);

    expect(loaded.modules.map(({ path }) => path)).toStrictEqual(['nested/child', 'one', 'two']);
    expect(loaded.groups.map(({ path }) => path)).toStrictEqual(['', 'nested']);
  });

  test('accepts a root module without inventing an owner directory', () => {
    const loaded = parseArchitecture(declaration());

    expect(loaded.modules.map(({ path }) => path)).toStrictEqual(['']);
    expect(loaded.groups).toStrictEqual([]);
  });

  test.each(invalidIdentities)('rejects invalid identity %#', (source, message) => {
    const document = declaration(source);

    expect(() => parseArchitecture(document)).toThrow(message);
  });
});

describe('finite source growth', () => {
  test('permits eight group children and rejects the ninth', () => {
    const eight: JsonObject = {};

    for (let index = 0; index < 8; index += 1) eight[`child-${String(index)}`] = moduleNode();
    const valid = declaration(group(eight));
    const ninth = declaration(group({ ...eight, ninth: moduleNode() }));
    const loaded = parseArchitecture(valid);

    expect(loaded.modules).toHaveLength(8);
    expect(() => parseArchitecture(ninth)).toThrow('Invalid architecture');
  });

  test('permits four grouping levels below src and rejects the fifth', () => {
    const four = declaration(nestedGroups(['branch', 'child', 'extra', 'leaf']));
    const five = declaration(nestedGroups(['branch', 'child', 'extra', 'fifth', 'leaf']));
    const loaded = parseArchitecture(four);

    expect(loaded.modules.map(({ path }) => path)).toStrictEqual(['root/branch/child/extra/leaf']);
    expect(() => parseArchitecture(five)).toThrow('Invalid architecture');
  });
});

describe('declared dependency identities', () => {
  test('requires each layer dependency to name a declared layer', () => {
    const layers = {
      implementation: { dependencies: ['missing'], intent: 'Implement operations.', role: 'implementation' },
    };

    const document = { ...declaration(), layers };

    expect(() => parseArchitecture(document)).toThrow("unknown layer 'missing'");
  });

  test('accepts distinct import kinds and canonical core subpaths', () => {
    const outside = [
      { intent: 'Read files.', internalPath: 'promises', kind: 'value', origin: 'core', source: 'node:fs' },
    ];

    const source = group({
      one: moduleNode({ dependencies: [dependency, { ...dependency, kind: 'type' }], outside }),
      two: moduleNode(),
    });

    const document = declaration(source);
    const parsed = parseArchitecture(document);

    expect(parsed.modules.map(({ path }) => path)).toStrictEqual(['one', 'two']);
  });
});
