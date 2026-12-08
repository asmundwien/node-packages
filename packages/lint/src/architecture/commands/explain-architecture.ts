import path from 'node:path';

import { minimatch } from 'minimatch';

import { loadArchitecture } from '../declaration/index.ts';
import { protectedRoleDependencies } from '../dependencies/index.ts';
import { filesystemPolicy, runtimeRecipe } from '../filesystem/index.ts';

import type { ProtectedPolicy } from '../../eslint/configuration/policy-options.ts';
import type { SetupOptions } from '../../eslint/configuration/setup-options.ts';
import type { LoadedArchitecture } from '../declaration/index.ts';

function selectedInterface(owner: LoadedArchitecture['modules'][number], file: string) {
  return Object.entries(owner.module.entrypoints).find(
    ([, entry]) => file === path.posix.join('src', owner.path, entry),
  )?.[0];
}

function ownershipDescription(
  architecture: LoadedArchitecture,
  owner: LoadedArchitecture['modules'][number] | undefined,
  file: string,
) {
  if (owner === undefined) {
    return { ownership: 'undeclared' } as const;
  }

  const layer = architecture.declaration.layers[owner.module.layer];

  if (layer === undefined) throw new Error(`Unknown declared layer '${owner.module.layer}'.`);

  return {
    interfaces: owner.module.entrypoints,
    layer: owner.module.layer,
    layerDependencies: layer.dependencies,
    moduleDependencies: owner.module.dependencies,
    outsideDependencies: owner.module.outside,
    owner: owner.path,
    ownership: 'declared',
    protectedRoleDependencies: protectedRoleDependencies[layer.role],
    responsibility: owner.module.intent,
    role: layer.role,
    selectedInterface: selectedInterface(owner, file),
  } as const;
}

function approvedAdjustments(policy: ProtectedPolicy, file: string, layer: string | undefined) {
  return Object.entries(policy.adjustments ?? {}).filter(([, adjustment]) => {
    const isMatch =
      adjustment.scope.kind === 'files'
        ? adjustment.scope.files.includes(file)
        : adjustment.scope.kind === 'pattern'
          ? minimatch(file, adjustment.scope.files)
          : layer !== undefined && adjustment.scope.layers.includes(layer);

    return isMatch && (adjustment.ignores ?? []).every((pattern) => !minimatch(file, pattern));
  });
}

/**
Explain declared ownership without requiring the requested file to exist.
*/
export async function explainArchitecture({
  options,
  file,
  policy = {},
}: {
  readonly options: SetupOptions;
  readonly file: string;
  readonly policy?: ProtectedPolicy;
}) {
  const architecture = await loadArchitecture(options);

  const relative = path
    .relative(architecture.tsconfigRootDir, path.resolve(architecture.tsconfigRootDir, file))
    .split(path.sep)
    .join('/');

  const owner = architecture.modules.find(({ path: modulePath }) =>
    relative.startsWith(`${path.posix.join('src', modulePath)}/`),
  );

  return {
    approvedAdjustments: Object.fromEntries(approvedAdjustments(policy, relative, owner?.module.layer)),
    approvedExceptions: policy.exceptions?.[relative] ?? {},
    ...ownershipDescription(architecture, owner, relative),
    limits: { ...filesystemPolicy, ...runtimeRecipe(options.runtime) },
    lintExclusions: Object.fromEntries(
      Object.entries(policy.ignores ?? {}).filter(([, ignore]) => minimatch(relative, ignore.files)),
    ),
    path: relative,
  };
}
