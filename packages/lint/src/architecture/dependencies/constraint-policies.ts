import path from 'node:path';

import type { Layer, LoadedArchitecture } from '../declaration/index.ts';
import type { DependenciesPolicy } from 'eslint-plugin-boundaries';

export const protectedRoleDependencies = Object.freeze({
  implementation: Object.freeze(['implementation'] as const),
  orchestration: Object.freeze(['policy', 'implementation', 'orchestration'] as const),
  policy: Object.freeze(['policy', 'implementation'] as const),
}) satisfies Readonly<Record<Layer['role'], readonly Layer['role'][]>>;

function moduleSelector({ path: modulePath }: LoadedArchitecture['modules'][number]) {
  return { element: { type: path.posix.join('src', modulePath) } } as const;
}

type LayerModules = Readonly<Partial<Record<string, readonly ReturnType<typeof moduleSelector>[]>>>;

function groupModules(architecture: LoadedArchitecture) {
  const groups = Map.groupBy(architecture.modules, ({ module }) => module.layer);

  return Object.fromEntries(
    groups.entries().map(([name, entries]) => [name, entries.map((entry) => moduleSelector(entry))] as const),
  );
}

function layerTargets(groups: LayerModules, layers: readonly string[]) {
  return layers.flatMap((layer) =>
    ((Object.hasOwn(groups, layer) ? groups[layer] : undefined) ?? []).map((to) => ({ to })),
  );
}

function layerPolicies(architecture: LoadedArchitecture, groups: LayerModules): DependenciesPolicy[] {
  return Object.entries(architecture.declaration.layers).flatMap(([name, layer]) => {
    const from = Object.hasOwn(groups, name) ? groups[name] : undefined;

    return from === undefined ? [] : { allow: layerTargets(groups, layer.dependencies), from: [...from] };
  });
}

function rolePolicies(architecture: LoadedArchitecture, groups: LayerModules): DependenciesPolicy[] {
  const layers = Object.entries(architecture.declaration.layers);

  return layers.flatMap(([name, layer]) => {
    const from = Object.hasOwn(groups, name) ? groups[name] : undefined;

    if (from === undefined) return [];
    const allowedRoles = new Set<Layer['role']>(protectedRoleDependencies[layer.role]);

    const targets = layers
      .values()
      .filter(([, target]) => allowedRoles.has(target.role))
      .map(([target]) => target)
      .toArray();

    return { allow: layerTargets(groups, targets), from: [...from] };
  });
}

function internalAndOutsidePolicies(architecture: LoadedArchitecture): DependenciesPolicy[] {
  return [
    { allow: { to: { module: { origin: ['external', 'core'] } } } },
    ...architecture.modules.map((entry) => {
      return {
        allow: { to: moduleSelector(entry) },
        from: moduleSelector(entry),
      };
    }),
  ];
}

export function constraintPolicies(architecture: LoadedArchitecture): Readonly<{
  layer: DependenciesPolicy[];
  role: DependenciesPolicy[];
}> {
  const groups = groupModules(architecture);
  const shared = internalAndOutsidePolicies(architecture);

  return {
    layer: [...layerPolicies(architecture, groups), ...shared],
    role: [...rolePolicies(architecture, groups), ...shared],
  };
}
