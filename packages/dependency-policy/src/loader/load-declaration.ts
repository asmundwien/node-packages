import path from "node:path";
import { pathToFileURL } from "node:url";

import { declarationKey, declarationModuleSchema, snapshotDeclaration } from "../declaration/index.ts";

import type { PackageDeclaration } from "../declaration/index.ts";

export async function loadDeclaration(directory: string): Promise<PackageDeclaration> {
  const configPath = path.join(directory, "dependency-policy.config.ts");

  try {
    // Runtime registrations select configuration modules, so their paths cannot be static imports.
    const imported: unknown = await import(pathToFileURL(configPath).href);

    const parsed = declarationModuleSchema.parse(imported);

    return snapshotDeclaration(parsed.default[declarationKey]);
  } catch (error) {
    throw new Error(`Cannot load dependency policy for package ${directory} from ${configPath}`, { cause: error });
  }
}
