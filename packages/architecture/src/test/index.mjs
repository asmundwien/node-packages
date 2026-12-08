import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import extractDepcruiseOptions from "dependency-cruiser/config-utl/extract-depcruise-options";

import { architecture } from "../index.mjs";

/**
@param {string} directory
@param {string} name
@param {string} contents
@returns {Promise<void>}
*/
async function writeSource(directory, name, contents) {
  const filename = path.join(directory, name);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, contents);
}

/**
@param {string} directory
@param {{ readonly config: import('dependency-cruiser').IConfiguration, readonly files: Readonly<Record<string, string>> }} fixture
@returns {Promise<string>}
*/
async function writeFixture(directory, { config, files }) {
  const dependencies = new URL("../../node_modules", import.meta.url);
  await symlink(dependencies, path.join(directory, "node_modules"), "dir");
  await writeSource(directory, "package.json", JSON.stringify({ type: "module" }));
  const entries = Object.entries(files);
  await Promise.all(entries.map(([name, contents]) => writeSource(directory, name, contents)));
  const configPath = path.join(directory, ".dependency-cruiser.json");
  await writeFile(configPath, JSON.stringify(config));

  return configPath;
}

/**
@param {import('dependency-cruiser').IConfiguration} config
@param {Readonly<Record<string, string>>} files
@returns {Promise<import('dependency-cruiser').ICruiseResult>}
*/
export async function cruiseFiles(config, files) {
  const temporaryDirectory = await mkdtemp(path.join(tmpdir(), "architecture-"));
  // Enhanced-resolve canonicalizes symlinks before computing source-relative paths.
  const directory = await realpath(temporaryDirectory);

  try {
    const configPath = await writeFixture(directory, { config, files });
    const options = await extractDepcruiseOptions(configPath);
    const { output } = await cruise(["src"], { ...options, baseDir: directory, outputType: "json" });

    return JSON.parse(String(output));
  } finally {
    await rm(directory, { force: true, recursive: true });
  }
}

/**
@param {string} from
@param {string} to
@returns {Record<string, string>}
*/
export function importingFiles(from, to) {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  const specifier = relative.startsWith(".") ? relative : `./${relative}`;

  return {
    [from]: `import { value } from ${JSON.stringify(specifier)}; export { value };`,
    [to]: to.endsWith(".cjs") ? "exports.value = 1;" : "export const value = 1;",
  };
}

/**
@param {import('dependency-cruiser').ICruiseResult} result
@param {{ readonly from: string, readonly to: string }} edge
@returns {import('dependency-cruiser').IDependency | undefined}
*/
export function dependencyOf(result, { from, to }) {
  const source = result.modules.find((module) => module.source === from);

  return source?.dependencies.find((entry) => entry.resolved === to);
}

/**
@returns {import('dependency-cruiser').IConfiguration}
*/
export function declaredArchitecture() {
  const builder = architecture();
  builder.module("feature", (feature) => {
    feature.privateModule("child", (child) => {
      child.privateModule("grandchild");
      child.module("public-grandchild");
    });
    feature.privateModule("sibling");
    feature.module("public-child");
  });
  builder.module("other", (other) => {
    other.module("nested");
  });
  builder.privateModule("root-private");

  return builder.build();
}
