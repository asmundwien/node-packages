import { realpath, stat } from "node:fs/promises";
import path from "node:path";

import { assertDisjoint } from "../declaration/index.ts";

import { assertInventory } from "./assert-inventory.ts";
import { loadDeclaration } from "./load-declaration.ts";

import type { RegisteredPackage } from "../declaration/index.ts";

interface PackageDirectory {
  readonly path: string;
  readonly directory: string;
}

export interface LoadedProject {
  readonly root: string;
  readonly packages: readonly RegisteredPackage[];
}

async function projectDirectory(root: string): Promise<string> {
  try {
    const directory = await realpath(root);
    const metadata = await stat(directory);

    if (!metadata.isDirectory()) {
      throw new TypeError("The project root must be a directory");
    }

    return directory;
  } catch (error) {
    throw new Error(`Cannot resolve dependency policy project root ${root}`, { cause: error });
  }
}

function assertContained(relativePath: string): void {
  if (
    relativePath === "" ||
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    throw new TypeError(`Registered package directory escapes the project root: ${relativePath}`);
  }
}

async function assertPackageDirectory(directory: string): Promise<void> {
  const metadata = await stat(directory);

  if (!metadata.isDirectory()) {
    throw new TypeError("The registered package path must be a directory");
  }
}

async function packageDirectory(root: string, packagePath: string): Promise<PackageDirectory> {
  const directory = path.join(root, packagePath);

  try {
    const resolved = await realpath(directory);
    const containedPath = path.relative(root, resolved);

    assertContained(containedPath);

    await assertPackageDirectory(resolved);

    return { directory: resolved, path: containedPath.split(path.sep).join("/") };
  } catch (error) {
    const configPath = path.join(directory, "dependency-policy.config.ts");

    throw new Error(`Cannot resolve registered package ${directory} with dependency policy ${configPath}`, {
      cause: error,
    });
  }
}

function assertDistinctDirectories(directories: readonly PackageDirectory[]): void {
  const paths: string[] = [];

  for (const directory of directories) {
    assertDisjoint(paths, directory.path);
    paths.push(directory.path);
  }
}

async function loadPackage(directory: PackageDirectory): Promise<RegisteredPackage> {
  const declaration = await loadDeclaration(directory.directory);
  await assertInventory(directory.directory, declaration);

  return { declaration, path: directory.path };
}

export async function loadProject(options: {
  readonly root: string;
  readonly paths: readonly string[];
}): Promise<LoadedProject> {
  const root = await projectDirectory(options.root);

  const directories = await Promise.all(
    options.paths.map(async (packagePath) => await packageDirectory(root, packagePath)),
  );

  assertDistinctDirectories(directories);

  return { packages: await Promise.all(directories.map(async (directory) => await loadPackage(directory))), root };
}
