import { declarationPolicy as filesystemPolicy } from '../declaration/index.ts';

import { RUNTIME, runtimeRecipe } from './runtime-recipe.ts';

import type { Architecture, LoadedArchitecture } from '../declaration/index.ts';
import type { Runtime } from './runtime-recipe.ts';
import type { FolderStructureConfig } from 'eslint-plugin-project-structure';

export type FilesystemOptions = Readonly<{ architecture: LoadedArchitecture; runtime: Runtime }>;

type StructureRule = Exclude<FolderStructureConfig['structure'], unknown[]>;


function structureNode(node: Architecture['source'], name: string, runtime: Runtime): StructureRule {
  if (node.kind === 'module') {
    const recipe = runtimeRecipe(runtime);

    for (const file of Object.values(node.entrypoints)) {
      if (runtime !== RUNTIME.REACT && file.endsWith('.tsx')) {
        throw new Error(`Interface '${name}/${file}' requires the protected React runtime recipe.`);
      }
    }

    return {
      children: [{ name: recipe.filename }],
      enforceExistence: Object.values(node.entrypoints),
      name,
    };
  }

  return {
    children: Object.entries(node.children).map(([childName, child]) => structureNode(child, childName, runtime)),
    name,
  };
}

export function structureConfig({ architecture, runtime }: FilesystemOptions): FolderStructureConfig {
  const structure = structureNode(architecture.declaration.source, filesystemPolicy.sourceRoot, runtime);

  const interfaces = architecture.modules.flatMap(({ path, module }) =>
    Object.values(module.entrypoints).map((file) => (path === '' ? file : `${path}/${file}`)),
  );

  return {
    projectRoot: architecture.tsconfigRootDir,
    structure: { ...structure, enforceExistence: interfaces },
    structureRoot: filesystemPolicy.sourceRoot,
  };
}

function leafRules(runtime: Runtime) {
  const rules: Record<string, string | Readonly<Record<string, string>>> = {};

  for (const [suffix, { maximum, minimum }] of Object.entries(runtimeRecipe(runtime).suffixes)) {
    rules[suffix] = `kebab-case | exists:${String(minimum)}-${String(maximum)}`;
  }

  return { ...rules, '*': { '.dir': 'exists:0' }, '.*': 'exists:0' };
}

export function lsLintConfig({ architecture, runtime }: FilesystemOptions) {
  type CountRules = Readonly<Record<string, string | Readonly<Record<string, string>>>>;

  const ls: Record<string, string | CountRules> = {};

  function declareDirectory(path: string, rules: CountRules) {
    if (path === '') Object.assign(ls, rules);
    else ls[path] = { '.dir': 'exists:1', ...rules };
  }

  for (const { path, group } of architecture.groups) {
    declareDirectory(path, {
      '*': { '.dir': `regex:^(${Object.keys(group.children).join('|')})$` },
      '.*': 'exists:0',
    });
  }

  for (const { path } of architecture.modules) {
    declareDirectory(path, leafRules(runtime));
  }

  return { ls };
}
