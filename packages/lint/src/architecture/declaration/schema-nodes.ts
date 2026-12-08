import { Type } from '@sinclair/typebox';

export const schemaNodes = {
  intent: Type.String({ pattern: '\\S' }),
  literalPath: Type.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*(?:/[a-z0-9]+(?:-[a-z0-9]+)*)*$' }),
  name: Type.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' }),
};

const kind = Type.Union([Type.Literal('value'), Type.Literal('type')]);

const internalPath = Type.Union([
  Type.Null(),
  Type.String({ pattern: '^[a-zA-Z0-9_@-]+(?:\\.[a-zA-Z0-9_@-]+)*(?:/[a-zA-Z0-9_@-]+(?:\\.[a-zA-Z0-9_@-]+)*)*$' }),
]);

const roles = Type.Union([Type.Literal('policy'), Type.Literal('implementation'), Type.Literal('orchestration')]);

const modulePath = Type.Union([schemaNodes.literalPath, Type.Literal('')]);

const entrypoints = Type.Record(schemaNodes.name, Type.String({ pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*\\.tsx?$' }), {
  additionalProperties: false,
  minProperties: 1,
});

const external = Type.Object(
  {
    intent: schemaNodes.intent,
    internalPath,
    kind,
    origin: Type.Literal('external'),
    source: Type.String({ pattern: '^(?:@[a-z0-9][a-z0-9._-]*/)?[a-z0-9][a-z0-9._-]*$' }),
  },
  { additionalProperties: false },
);

const core = Type.Object(
  {
    intent: schemaNodes.intent,
    internalPath,
    kind,
    origin: Type.Literal('core'),
    source: Type.String({ pattern: '^node:[a-z][a-z0-9_]*$' }),
  },
  { additionalProperties: false },
);

export const leafSchemas = {
  dependency: Type.Object(
    {
      entrypoint: schemaNodes.name,
      intent: schemaNodes.intent,
      kind,
      module: modulePath,
    },
    { additionalProperties: false },
  ),
  layer: Type.Object(
    {
      dependencies: Type.Array(schemaNodes.name, { uniqueItems: true }),
      intent: schemaNodes.intent,
      role: roles,
    },
    { additionalProperties: false },
  ),
  module: Type.Object(
    {
      dependencies: Type.Array(Type.Ref('dependency')),
      entrypoints,
      intent: schemaNodes.intent,
      kind: Type.Literal('module'),
      layer: schemaNodes.name,
      outside: Type.Array(Type.Ref('outside')),
    },
    { additionalProperties: false },
  ),
  outside: Type.Union([core, external]),
};
