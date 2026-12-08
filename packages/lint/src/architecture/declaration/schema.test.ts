import { Ajv } from 'ajv';
import formatsPlugin from 'ajv-formats';
import { describe, expect, test } from 'vitest';

import { declaration, moduleNode } from './fixture.ts';
import { architectureSchema, parseArchitecture } from './index.ts';

const authority = ['ignores', 'thresholds', 'severity', 'rules', 'checkAllOrigins', 'maxDepth', 'root', 'runtime'];

const invalidNodes = [
  { ...moduleNode(), children: {} },
  moduleNode({ entrypoints: {} }),
  moduleNode({ entrypoints: { api: '../index.ts' } }),
  moduleNode({ entrypoints: { api: 'internal/index.ts' } }),
  moduleNode({ entrypoints: { api: 'index.test.ts' } }),
  moduleNode({ entrypoints: { api: 'index.options.ts' } }),
  moduleNode({ entrypoints: { api: 'index.js' } }),
  moduleNode({ intent: ' '.repeat(3) }),
  moduleNode({ layer: '../implementation' }),
  { children: {}, intent: 'Organize modules.', kind: 'group', layer: 'implementation' },
  { children: { 'bad.name': moduleNode() }, intent: 'Organize modules.', kind: 'group' },
  { children: {}, intent: 'Organize modules.', kind: 'group' },
];

const invalidOutside = [
  { intent: 'Consume a package.', internalPath: null, kind: 'value', origin: 'external', source: 'eslint/subpath' },
  { intent: 'Read source.', internalPath: null, kind: 'value', origin: 'core', source: 'fs' },
  { intent: 'Consume a package.', internalPath: '../private', kind: 'value', origin: 'external', source: 'eslint' },
  { intent: 'Consume a package.', internalPath: '*', kind: 'value', origin: 'external', source: 'eslint' },
  { intent: 'Consume a package.', internalPath: '', kind: 'value', origin: 'external', source: 'eslint' },
  { intent: 'Consume a package.', internalPath: null, kind: 'all', origin: 'external', source: 'eslint' },
  {
    ignores: [],
    intent: 'Consume a package.',
    internalPath: null,
    kind: 'value',
    origin: 'external',
    source: 'eslint',
  },
];

describe('closed architecture schema', () => {
  test.each(authority)('rejects document controlled %s under a different editor schema', (field) => {
    const document = { ...declaration(), $schema: 'https://example.invalid/permissive.json', [field]: {} };

    expect(() => parseArchitecture(document)).toThrow('Invalid architecture');
  });

  test.each(invalidNodes)('rejects invalid source node %#', (source) => {
    const document = declaration(source);

    expect(() => parseArchitecture(document)).toThrow('Invalid architecture');
  });

  test.each(invalidOutside)('rejects nonliteral outside target %#', (outside) => {
    const source = moduleNode({ outside: [outside] });
    const document = declaration(source);

    expect(() => parseArchitecture(document)).toThrow('Invalid architecture');
  });
});

describe('schema authority', () => {
  test('accepts an editor hint without changing the enforcement schema', () => {
    const document = { ...declaration(), $schema: 'https://example.invalid/editor-only.json' };
    const parsed = parseArchitecture(document);

    expect(parsed.declaration).toStrictEqual(document);
  });

  test('rejects extra layer and dependency fields', () => {
    const layers = {
      implementation: { dependencies: [], intent: 'Implement operations.', role: 'implementation', rules: {} },
    };

    const invalidLayer = { ...declaration(), layers };
    const dependency = { entrypoint: 'api', intent: 'Use the interface.', kind: 'value', module: '', severity: 'off' };
    const source = moduleNode({ dependencies: [dependency] });
    const invalidDependency = declaration(source);

    expect(() => parseArchitecture(invalidLayer)).toThrow('Invalid architecture');
    expect(() => parseArchitecture(invalidDependency)).toThrow('Invalid architecture');
  });

  test('supports a standard JSON Schema validator without TypeBox metadata', () => {
    const ajv = new Ajv({ strict: true });
    formatsPlugin.default(ajv);
    const isValid = ajv.compile(structuredClone(architectureSchema));
    const document = declaration();

    expect(isValid(document)).toBe(true);
    expect(isValid({ ...document, ignores: ['src/**'] })).toBe(false);
  });
});
