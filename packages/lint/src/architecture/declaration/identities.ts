import { builtinModules } from 'node:module';

import type { Architecture, Group, Module } from './schema.ts';
import type { ReadonlyDeep } from 'type-fest';

export type FlattenedModules = readonly Readonly<{ module: Module; path: string }>[];

export type FlattenedGroups = readonly Readonly<{ group: Group; path: string }>[];

export function flattenSource(source: Architecture['source']) {
  const modules: { module: Module; path: string }[] = [];
  const groups: { group: Group; path: string }[] = [];
  let firstInterface = '';

  function visit(node: Architecture['source'], path: string) {
    if (node.kind === 'module') {
      modules.push({ module: node, path });

      if (firstInterface === '') {
        for (const file of Object.values(node.entrypoints)) {
          if (firstInterface === '') firstInterface = path === '' ? file : `${path}/${file}`;
        }
      }

      return;
    }

    groups.push({ group: node, path });

    for (const [name, child] of Object.entries(node.children)) {
      visit(child, path === '' ? name : `${path}/${name}`);
    }
  }

  visit(source, '');

  return { firstInterface, groups, modules };
}

function requireUnique(identities: readonly string[], description: string) {
  const unique = new Set(identities);

  if (unique.size !== identities.length) throw new Error(`Architecture has duplicate ${description}.`);
}

function validateLayers(layers: Architecture['layers']) {
  for (const [name, layer] of Object.entries(layers)) {
    for (const dependency of layer.dependencies) {
      if (!Object.hasOwn(layers, dependency)) {
        throw new Error(`Layer '${name}' references unknown layer '${dependency}'.`);
      }
    }
  }
}

function validateModuleIdentity({ module, path }: FlattenedModules[number]) {
  const owner = path === '' ? 'src' : path;
  requireUnique(Object.values(module.entrypoints), `entrypoint files in module '${owner}'`);
  requireUnique(
    module.dependencies.map(({ entrypoint, kind, module: target }) => `${target}:${entrypoint}:${kind}`),
    `dependencies in module '${owner}'`,
  );
  requireUnique(
    module.outside.map(({ internalPath, kind, origin, source }) => `${origin}:${source}:${internalPath ?? ''}:${kind}`),
    `outside dependencies in module '${owner}'`,
  );
}

function validateReferences(
  { module, path }: FlattenedModules[number],
  knownModules: ReadonlyDeep<ReadonlyMap<string, Module>>,
) {
  const owner = path === '' ? 'src' : path;

  for (const dependency of module.dependencies) {
    const target = knownModules.get(dependency.module);

    if (target === undefined) throw new Error(`Module '${owner}' references unknown module '${dependency.module}'.`);

    if (!Object.hasOwn(target.entrypoints, dependency.entrypoint)) {
      throw new Error(
        `Module '${owner}' references unknown entrypoint '${dependency.module}:${dependency.entrypoint}'.`,
      );
    }
  }
}

function validateCoreSources({ module, path }: FlattenedModules[number]) {
  for (const outside of module.outside) {
    if (outside.origin !== 'core') continue;

    const source = outside.internalPath === null ? outside.source : `${outside.source}/${outside.internalPath}`;

    if (!builtinModules.includes(source) && !builtinModules.includes(source.replace(/^node:/u, ''))) {
      throw new Error(`Module '${path === '' ? 'src' : path}' declares unknown core source '${source}'.`);
    }
  }
}

export function validateIdentities(declaration: Architecture, modules: FlattenedModules) {
  const knownModules = new Map(modules.map(({ module, path }) => [path, module]));
  validateLayers(declaration.layers);

  for (const entry of modules) {
    if (!Object.hasOwn(declaration.layers, entry.module.layer)) {
      throw new Error(
        `Module '${entry.path === '' ? 'src' : entry.path}' references unknown layer '${entry.module.layer}'.`,
      );
    }

    validateModuleIdentity(entry);
    validateReferences(entry, knownModules);
    validateCoreSources(entry);
  }
}
