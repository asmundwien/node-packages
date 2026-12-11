import { assertDisjoint, directoryPath } from "./paths.ts";

import type { AreaDeclaration, PackageDeclaration } from "./schemas.ts";

function snapshotAreas(areas: readonly AreaDeclaration[]): readonly AreaDeclaration[] {
  const result: AreaDeclaration[] = [];

  for (const area of areas) {
    const snapshot = { areas: snapshotAreas(area.areas), path: directoryPath(area.path), visibility: area.visibility };

    assertDisjoint(
      result.map((entry) => entry.path),
      snapshot.path,
    );
    result.push(snapshot);
  }

  return result;
}

export function snapshotDeclaration(declaration: PackageDeclaration): PackageDeclaration {
  return { areas: snapshotAreas(declaration.areas) };
}
