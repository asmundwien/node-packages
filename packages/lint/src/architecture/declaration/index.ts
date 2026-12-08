import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { Ajv } from 'ajv';
import formatsPlugin from 'ajv-formats';

import { flattenSource, validateIdentities } from './identities.ts';
import { architectureSchema } from './schema.ts';

import type { FlattenedGroups, FlattenedModules } from './identities.ts';
import type { Architecture } from './schema.ts';

export { architectureSchema, declarationPolicy } from './schema.ts';

export type { Architecture, Layer, Module } from './schema.ts';

export type NormalizedArchitecture = Readonly<{
  declaration: Architecture;
  firstInterface: string;
  groups: FlattenedGroups;
  modules: FlattenedModules;
}>;

export type LoadedArchitecture = NormalizedArchitecture &
  Readonly<{
    architecturePath: string;
    tsconfigRootDir: string;
  }>;

const ajv = new Ajv({ allErrors: true, strict: true });

formatsPlugin.default(ajv);

const isArchitecture = ajv.compile<Architecture>(architectureSchema);

export function parseArchitecture(document: unknown): NormalizedArchitecture {
  if (!isArchitecture(document)) {
    throw new Error(`Invalid architecture: ${ajv.errorsText(isArchitecture.errors, { separator: '; ' })}`);
  }

  const normalized = flattenSource(document.source);
  validateIdentities(document, normalized.modules);

  return { declaration: document, ...normalized };
}

export async function loadArchitecture(
  options: Readonly<{ architecture: string; tsconfigRootDir: string }>,
): Promise<LoadedArchitecture> {
  const projectRoot = path.resolve(options.tsconfigRootDir);
  const architecturePath = path.resolve(projectRoot, options.architecture);
  const document: unknown = JSON.parse(await readFile(architecturePath, 'utf8'));

  return { architecturePath, ...parseArchitecture(document), tsconfigRootDir: projectRoot };
}
