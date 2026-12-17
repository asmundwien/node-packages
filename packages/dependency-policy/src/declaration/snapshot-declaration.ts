import { assertDisjoint, directoryPath } from "./paths.ts";

import type { ModuleDeclaration, PackageDeclaration } from "./schemas.ts";

function snapshotFiles(files: readonly string[], modules: readonly ModuleDeclaration[]): readonly string[] {
  const result = files.map((file) => directoryPath(file));
  const unique = new Set(result);

  if (unique.size !== result.length) throw new TypeError("Duplicate required file declaration");

  for (const file of result) {
    if (modules.some((module) => file === module.path || file.startsWith(`${module.path}/`))) {
      throw new TypeError(`Required file belongs to a declared child module: ${file}`);
    }
  }

  return result;
}

export function snapshotDeclaration(declaration: PackageDeclaration): PackageDeclaration {
  const modules: ModuleDeclaration[] = [];

  for (const module of declaration.modules) {
    const path = directoryPath(module.path);
    assertDisjoint(
      modules.map((entry) => entry.path),
      path,
    );
    modules.push({ ...snapshotDeclaration(module), path, visibility: module.visibility });
  }

  return { files: snapshotFiles(declaration.files, modules), modules };
}
