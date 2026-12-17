import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { afterEach, beforeEach, describe, expect, test } from "vitest";

import { loadProject } from "./index.ts";

const policyModule = pathToFileURL(path.resolve(import.meta.dirname, "../declaration/package-policy.ts")).href;

const fixture = { root: "", temporaryDirectory: "" };

async function writePolicy(options: { readonly directory: string; readonly expression: string }): Promise<void> {
  await mkdir(options.directory, { recursive: true });
  await mkdir(path.join(options.directory, "src"), { recursive: true });
  await writeFile(
    path.join(options.directory, "dependency-policy.config.ts"),
    `import { packagePolicy } from ${JSON.stringify(policyModule)};
export default ${options.expression};`,
  );
}

async function writeRegisteredPolicies(): Promise<void> {
  await writePolicy({
    directory: path.join(fixture.root, "packages/first"),
    expression: 'packagePolicy().publicModule("src")',
  });
  await mkdir(path.join(fixture.root, "packages/first/src/src"), { recursive: true });
  await writeFile(path.join(fixture.root, "packages/first/src/src/index.ts"), "export {};");
  await writePolicy({
    directory: path.join(fixture.root, "packages/second"),
    expression: 'packagePolicy().module("implementation")',
  });
}

async function writeImplementationEntry(): Promise<void> {
  await mkdir(path.join(fixture.root, "packages/second/src/implementation"), { recursive: true });
  await writeFile(path.join(fixture.root, "packages/second/src/implementation/index.ts"), "export {};");
}

async function setupRegisteredProject(): Promise<string> {
  const rootAlias = path.join(fixture.temporaryDirectory, "project-alias");

  await writeRegisteredPolicies();
  await writeImplementationEntry();
  await mkdir(path.join(fixture.root, "packages/ignored"));
  await writeFile(
    path.join(fixture.root, "packages/ignored/dependency-policy.config.ts"),
    'throw new Error("not registered");',
  );
  await writeFile(path.join(fixture.root, "dependency-policy.config.ts"), 'throw new Error("not a package");');
  await mkdir(path.join(fixture.root, "aliases"));
  await symlink(path.join(fixture.root, "packages/second"), path.join(fixture.root, "aliases/second"), "dir");
  await symlink(fixture.root, rootAlias, "dir");

  return rootAlias;
}

async function createFixture(): Promise<void> {
  const created = await mkdtemp(path.join(tmpdir(), "dependency-policy-project-"));

  fixture.temporaryDirectory = await realpath(created);
  fixture.root = path.join(fixture.temporaryDirectory, "project");

  await mkdir(fixture.root);
  await writeFile(path.join(fixture.temporaryDirectory, "package.json"), JSON.stringify({ type: "module" }));
}

async function removeFixture(): Promise<void> {
  await rm(fixture.temporaryDirectory, { force: true, recursive: true });
}

async function setupEmptyProject(): Promise<string> {
  const rootAlias = path.join(fixture.temporaryDirectory, "empty-project-alias");

  await writeFile(path.join(fixture.root, "dependency-policy.config.ts"), 'throw new Error("not registered");');
  await symlink(fixture.root, rootAlias, "dir");

  return rootAlias;
}

async function prepareEscape(): Promise<void> {
  const outsideDirectory = path.join(fixture.temporaryDirectory, "outside");

  await writePolicy({ directory: outsideDirectory, expression: "packagePolicy()" });
  await symlink(outsideDirectory, path.join(fixture.root, "escaped"), "dir");
}

async function prepareInvalidPackage(): Promise<void> {
  await mkdir(path.join(fixture.root, "packages"));
  await writeFile(path.join(fixture.root, "packages/package-file"), "not a directory");
}

async function prepareBrokenConfig(): Promise<void> {
  const directory = path.join(fixture.root, "packages/broken");

  await mkdir(directory, { recursive: true });
  await writeFile(
    path.join(directory, "dependency-policy.config.ts"),
    'throw new Error("registered configuration failed");',
  );
}

async function prepareConflictingPackages(secondTarget: string): Promise<void> {
  const firstDirectory = path.join(fixture.root, "packages/one");
  const secondDirectory = path.join(fixture.root, secondTarget);

  await mkdir(secondDirectory, { recursive: true });
  await symlink(firstDirectory, path.join(fixture.root, "first-alias"), "dir");
  await symlink(secondDirectory, path.join(fixture.root, "second-alias"), "dir");
}

const validProjects = [
  {
    name: "only registered packages in order with canonical root and real package paths",
    packages: [
      {
        declaration: {
          files: [],
          modules: [{ files: [], modules: [], path: "implementation", visibility: "private" }],
        },
        path: "packages/second",
      },
      {
        declaration: { files: [], modules: [{ files: [], modules: [], path: "src", visibility: "public" }] },
        path: "packages/first",
      },
    ],
    paths: ["aliases/second", "packages/first"],
    prepare: setupRegisteredProject,
  },
  {
    name: "an empty registration without reading configurations",
    packages: [],
    paths: [],
    prepare: setupEmptyProject,
  },
] as const;

const packageFailures = [
  {
    cause: { message: "Registered package directory escapes the project root: ../outside", name: "TypeError" },
    configContext: "with dependency policy",
    context: "Cannot resolve registered package",
    name: "a symlink whose real directory escapes the project root",
    packagePath: "escaped",
    prepare: prepareEscape,
  },
  {
    cause: { code: "ENOENT" },
    configContext: "with dependency policy",
    context: "Cannot resolve registered package",
    name: "a missing package directory",
    packagePath: "packages/missing",
    prepare: prepareInvalidPackage,
  },
  {
    cause: { message: "The registered package path must be a directory", name: "TypeError" },
    configContext: "with dependency policy",
    context: "Cannot resolve registered package",
    name: "a file package path",
    packagePath: "packages/package-file",
    prepare: prepareInvalidPackage,
  },
  {
    cause: { message: "registered configuration failed", name: "Error" },
    configContext: "from",
    context: "Cannot load dependency policy for package",
    name: "a registered package configuration failure",
    packagePath: "packages/broken",
    prepare: prepareBrokenConfig,
  },
] as const;

const conflictingPackages = [
  {
    message: 'Duplicate or overlapping directories "packages/one" and "packages/one"',
    name: "duplicate aliases",
    secondTarget: "packages/one",
  },
  {
    message: 'Duplicate or overlapping directories "packages/one" and "packages/one/nested"',
    name: "overlapping aliases",
    secondTarget: "packages/one/nested",
  },
] as const;

const invalidRoots = [
  { cause: { code: "ENOENT" }, name: "a missing root", rootPath: "missing" },
  {
    cause: { message: "The project root must be a directory", name: "TypeError" },
    name: "a file root",
    rootPath: "root-file",
  },
] as const;

describe(loadProject, () => {
  beforeEach(createFixture);

  afterEach(removeFixture);

  test.each(validProjects)("loads $name", async ({ packages, paths, prepare }) => {
    const root = await prepare();

    await expect(loadProject({ paths, root })).resolves.toStrictEqual({ packages, root: fixture.root });
  });

  test.each(packageFailures)("rejects $name with configuration context", async (entry) => {
    await entry.prepare();
    const directory = path.join(fixture.root, entry.packagePath);

    await expect(loadProject({ paths: [entry.packagePath], root: fixture.root })).rejects.toMatchObject({
      cause: entry.cause,
      message: `${entry.context} ${directory} ${entry.configContext} ${path.join(directory, "dependency-policy.config.ts")}`,
    });
  });

  test.each(conflictingPackages)("rejects $name before loading declarations", async ({ message, secondTarget }) => {
    await prepareConflictingPackages(secondTarget);

    await expect(loadProject({ paths: ["first-alias", "second-alias"], root: fixture.root })).rejects.toThrow(
      new TypeError(message),
    );
  });

  test.each(invalidRoots)("rejects $name even with no registered packages", async ({ cause, rootPath }) => {
    const root = path.join(fixture.temporaryDirectory, rootPath);

    await writeFile(path.join(fixture.temporaryDirectory, "root-file"), "not a directory");

    await expect(loadProject({ paths: [], root })).rejects.toMatchObject({
      cause,
      message: `Cannot resolve dependency policy project root ${root}`,
    });
  });
});
