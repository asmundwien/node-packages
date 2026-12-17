import { readdir } from "node:fs/promises";
import path from "node:path";

import type { PackageDeclaration } from "../declaration/index.ts";

const testCandidate = /\.test\.(?:[cm]?[jt]s|[jt]sx)$/u;

function* ancestors(file: string): Generator<string> {
  let directory = path.posix.dirname(file);

  while (directory !== ".") {
    yield directory;
    directory = path.posix.dirname(directory);
  }
}

function* declaredFiles(declaration: PackageDeclaration, prefix: string): Generator<string> {
  for (const file of declaration.files) yield prefix + file;

  for (const module of declaration.modules) {
    const directory = `${prefix + module.path}/`;
    yield `${directory}index.ts`;
    yield* declaredFiles(module, directory);
  }
}

export async function assertInventory(directory: string, declaration: PackageDeclaration): Promise<void> {
  const files = new Set(declaredFiles(declaration, ""));
  const directories = new Set(files.values().flatMap((file) => ancestors(file)));
  const missing = new Set(files);
  const root = path.join(directory, "src");

  async function walk(relative: string): Promise<void> {
    const entries = await readdir(path.join(root, relative), { withFileTypes: true });

    for (const entry of entries) {
      const file = relative === "" ? entry.name : `${relative}/${entry.name}`;

      if (entry.isDirectory()) {
        if (!directories.has(file)) throw new TypeError(`Undeclared source directory: ${file}`);
        await walk(file);
      } else if (entry.isFile()) {
        if (!files.has(file) && !testCandidate.test(file)) throw new TypeError(`Undeclared source file: ${file}`);
        missing.delete(file);
      } else {
        throw new TypeError(`Unsupported source inventory entry: ${file}`);
      }
    }
  }

  await walk("");

  if (missing.size > 0) throw new TypeError(`Missing required source files: ${[...missing].join(", ")}`);
}
