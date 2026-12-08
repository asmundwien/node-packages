import path from 'node:path';

import type { LoadedArchitecture, Module } from '../declaration/index.ts';
import type { DependenciesPolicy } from 'eslint-plugin-boundaries';

function interfaceGrants({
  dependencies,
  modules,
}: Readonly<{
  dependencies: Module['dependencies'];
  modules: Readonly<Record<string, Module>>;
}>) {
  return dependencies.map((dependency) => {
    const target = modules[dependency.module];
    const file = target?.entrypoints[dependency.entrypoint];

    if (file === undefined) {
      throw new Error(`Unknown architecture entrypoint ${dependency.module}:${dependency.entrypoint}`);
    }

    return {
      dependency: { kind: dependency.kind },
      to: { element: { fileInternalPath: file, type: path.posix.join('src', dependency.module) } },
    };
  });
}

export function ownerPolicies(architecture: LoadedArchitecture): DependenciesPolicy[] {
  const modules = Object.fromEntries(architecture.modules.map((entry) => [entry.path, entry.module] as const));

  return architecture.modules.map(({ path: modulePath, module }) => {
    return {
      allow: [
        { to: { element: { type: path.posix.join('src', modulePath) } } },
        ...interfaceGrants({ dependencies: module.dependencies, modules }),
        ...module.outside.map(({ origin, source, internalPath, kind }) => {
          return {
            dependency: { kind },
            to: { module: { internalPath, origin, source } },
          };
        }),
      ],
      from: { element: { type: path.posix.join('src', modulePath) } },
    };
  });
}
