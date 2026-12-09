import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import extractDepcruiseOptions from "dependency-cruiser/config-utl/extract-depcruise-options";

import { architecture } from "../index.ts";

import type { IConfiguration, ICruiseResult, IDependency } from "dependency-cruiser";

async function writeSource(directory: string, name: string, contents: string): Promise<void> {
  const filename = path.join(directory, name);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, contents);
}

async function writeFixture(
  directory: string,
  { config, files }: { readonly config: IConfiguration; readonly files: Readonly<Record<string, string>> },
): Promise<string> {
  const dependencies = new URL("../../node_modules", import.meta.url);
  await symlink(dependencies, path.join(directory, "node_modules"), "dir");
  await writeSource(directory, "package.json", JSON.stringify({ type: "module" }));
  const entries = Object.entries(files);
  await Promise.all(
    entries.map(async ([name, contents]) => {
      await writeSource(directory, name, contents);
    }),
  );
  const configPath = path.join(directory, ".dependency-cruiser.json");
  await writeFile(configPath, JSON.stringify(config));

  return configPath;
}

export async function cruiseFiles(
  config: IConfiguration,
  files: Readonly<Record<string, string>>,
): Promise<ICruiseResult> {
  const temporaryDirectory = await mkdtemp(path.join(tmpdir(), "architecture-"));
  // Enhanced-resolve canonicalizes symlinks before computing source-relative paths.
  const directory = await realpath(temporaryDirectory);

  try {
    const configPath = await writeFixture(directory, { config, files });
    const options = await extractDepcruiseOptions(configPath);
    const { output } = await cruise(["src"], { ...options, baseDir: directory });

    if (typeof output === "string") {
      throw new TypeError("Expected dependency-cruiser to return a structured result.");
    }

    return output;
  } finally {
    await rm(directory, { force: true, recursive: true });
  }
}

export function importingFiles(from: string, to: string): Record<string, string> {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  const specifier = relative.startsWith(".") ? relative : `./${relative}`;

  return {
    [from]: `import { value } from ${JSON.stringify(specifier)}; export { value };`,
    [to]: to.endsWith(".cjs") ? "exports.value = 1;" : "export const value = 1;",
  };
}

export function dependencyOf(
  result: ICruiseResult,
  { from, to }: { readonly from: string; readonly to: string },
): IDependency | undefined {
  const source = result.modules.find((module) => module.source === from);

  return source?.dependencies.find((entry) => entry.resolved === to);
}

export function declaredArchitecture(): IConfiguration {
  const builder = architecture();
  builder.publicModule("feature", (feature) => {
    feature.privateModule("child", (child) => {
      child.privateModule("grandchild");
      child.publicModule("public-grandchild");
    });
    feature.privateModule("sibling");
    feature.publicModule("public-child");
  });
  builder.publicModule("other", (other) => {
    other.publicModule("nested");
  });
  builder.privateModule("root-private");

  return builder.build();
}
