import { Type } from '@sinclair/typebox';

import { leafSchemas, schemaNodes } from './schema-nodes.ts';

import type { Static } from '@sinclair/typebox';
import type { ReadonlyDeep } from 'type-fest';

export const declarationPolicy = { maxGroupDepth: 4, maxGroupFanout: 8, sourceRoot: 'src' } as const;

const moduleReference = Type.Ref('module');

function groupSchema<const Child extends string>(child: Child) {
  const children = child === 'module' ? moduleReference : Type.Union([moduleReference, Type.Ref(child)]);

  return Type.Object(
    {
      children: Type.Record(schemaNodes.name, children, {
        additionalProperties: false,
        maxProperties: declarationPolicy.maxGroupFanout,
        minProperties: 1,
      }),
      intent: schemaNodes.intent,
      kind: Type.Literal('group'),
    },
    { additionalProperties: false },
  );
}

const group4 = groupSchema('module');

const group3 = groupSchema('group4');

const group2 = groupSchema('group3');

const group1 = groupSchema('group2');

const group0 = groupSchema('group1');

const architecture = Type.Object(
  {
    $schema: Type.Optional(Type.String({ format: 'uri' })),
    layers: Type.Record(schemaNodes.name, Type.Ref('layer'), { additionalProperties: false, minProperties: 1 }),
    source: Type.Union([moduleReference, Type.Ref('group0')]),
  },
  { additionalProperties: false },
);

const schemas = Type.Module({ ...leafSchemas, architecture, group0, group1, group2, group3, group4 });

export const architectureSchema = schemas.Import('architecture', {
  $id: 'https://asmundwien.github.io/node-packages/schemas/architecture.schema.json',
  $schema: 'https://json-schema.org/draft-07/schema#',
});

export type Architecture = ReadonlyDeep<Static<typeof architectureSchema>>;

export type Module = Extract<Architecture['source'], { kind: 'module' }>;

export type Layer = Architecture['layers'][string];

export type Group = Extract<Architecture['source'], { kind: 'group' }>;
