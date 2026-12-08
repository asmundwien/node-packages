import type { JsonObject, JsonValue, ReadonlyDeep } from 'type-fest';

const EMPTY_OVERRIDES = {} as const;

export function moduleNode(overrides: ReadonlyDeep<JsonObject> = EMPTY_OVERRIDES) {
  return {
    dependencies: [],
    entrypoints: { api: 'index.ts' },
    intent: 'Own the declared operation.',
    kind: 'module',
    layer: 'implementation',
    outside: [],
    ...overrides,
  };
}

export function declaration(source: ReadonlyDeep<JsonValue> = moduleNode()) {
  return {
    layers: { implementation: { dependencies: [], intent: 'Implement operations.', role: 'implementation' } },
    source,
  };
}
