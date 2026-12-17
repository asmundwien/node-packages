import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { z } from "zod";

import { compilationOptions } from "./compilation-options.ts";

const dependencySchema = z.object({ couldNotResolve: z.boolean(), resolved: z.string() });
const moduleSchema = z.object({ dependencies: z.array(dependencySchema), source: z.string() });
const resultSchema = z.object({ modules: z.array(moduleSchema) });
const fixture = { root: "" };

async function writeWorkspace() {
  const files = [
    [
      "packages/consumer/package.json",
      '{"dependencies":{"@fixture/service":"workspace:*","external":"1.0.0"},"type":"module"}',
    ],
    [
      "packages/service/package.json",
      '{"exports":{".":{"types":"./src/api/index.d.ts","import":"./src/api/index.js"}},"name":"@fixture/service","type":"module"}',
    ],
    ["packages/service/src/api/index.d.ts", "export interface Value { readonly id: string; }"],
    ["packages/service/src/api/index.js", "export const value = 1;"],
    ["node_modules/external/package.json", '{"main":"index.js","name":"external"}'],
    ["node_modules/external/index.js", 'require("./internal.js");'],
    ["node_modules/external/internal.js", "module.exports = 1;"],
    [
      "packages/consumer/src/main.ts",
      'import type { Value } from "@fixture/service"; import "external"; export type { Value };',
    ],
  ] satisfies readonly (readonly [string, string])[];

  await Promise.all(
    files.map(async ([file, content]) => {
      const target = path.join(fixture.root, file);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }),
  );
  await mkdir(path.join(fixture.root, "node_modules/@fixture"), { recursive: true });
  await symlink(
    path.join(fixture.root, "packages/service"),
    path.join(fixture.root, "node_modules/@fixture/service"),
    "dir",
  );
}

async function aliasGraph() {
  await mkdir(path.join(fixture.root, "packages/consumer/src"), { recursive: true });
  await mkdir(path.join(fixture.root, "packages/unregistered/src"), { recursive: true });
  await writeFile(
    path.join(fixture.root, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        paths: { aliasValue: ["./packages/unregistered/src/index.ts"] },
      },
    }),
  );
  await writeFile(path.join(fixture.root, "packages/consumer/src/main.ts"), 'import "aliasValue";');
  await writeFile(path.join(fixture.root, "packages/unregistered/src/index.ts"), "export {};");

  const result = await cruise(["packages/consumer/src"], {
    ...compilationOptions({ root: fixture.root }),
    tsConfig: { fileName: path.join(fixture.root, "tsconfig.json") },
  });

  return resultSchema.parse(result.output);
}

describe(compilationOptions, () => {
  beforeEach(async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-resolution-"));

    fixture.root = await realpath(directory);
    await writeWorkspace();
  });

  afterEach(async () => {
    await rm(fixture.root, { force: true, recursive: true });
  });

  test("resolves workspace type exports to registered sources and filters installed external modules", async () => {
    const options = compilationOptions({ root: fixture.root });
    const result = await cruise(["packages/consumer/src"], options);
    const graph = resultSchema.parse(result.output);
    const consumer = graph.modules.find((module) => module.source === "packages/consumer/src/main.ts");

    expect(consumer?.dependencies).toContainEqual({
      couldNotResolve: false,
      resolved: "packages/service/src/api/index.d.ts",
    });
    expect(graph.modules.map((module) => module.source)).toContain("packages/service/src/api/index.d.ts");
    expect(graph.modules.map((module) => module.source)).not.toContain("node_modules/external/internal.js");
  });

  test("resolves aliases without hiding unregistered source targets", async () => {
    const graph = await aliasGraph();

    expect(
      graph.modules.find((module) => module.source === "packages/consumer/src/main.ts")?.dependencies,
    ).toContainEqual({
      couldNotResolve: false,
      resolved: "packages/unregistered/src/index.ts",
    });
    expect(graph.modules.map((module) => module.source)).toContain("packages/unregistered/src/index.ts");
  });
});
