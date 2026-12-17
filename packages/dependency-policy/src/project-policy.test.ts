import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { cruise } from "dependency-cruiser";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { z } from "zod";

import { projectPolicy } from "./project-policy.ts";

const policyEntry = pathToFileURL(path.join(import.meta.dirname, "index.ts")).href;

const moduleSchema = z.object({ source: z.string() });
const violationSchema = z.object({ from: z.string(), rule: z.object({ name: z.string() }), to: z.string() });

const resultSchema = z.object({
  modules: z.array(moduleSchema),
  summary: z.object({ violations: z.array(violationSchema) }),
});

const fixture = { root: "" };

const overlaps = [
  { first: "packages/example", second: "packages/example" },
  { first: "packages/example", second: "packages/example/nested" },
  { first: "packages/example/nested", second: "packages/example" },
  { first: "packages//example/", second: "packages\\example" },
];

async function writePackage(directory: string, declaration: string, files: readonly (readonly [string, string])[]) {
  const packageDirectory = path.join(fixture.root, directory);

  await mkdir(path.join(packageDirectory, "src"), { recursive: true });
  await writeFile(
    path.join(packageDirectory, "dependency-policy.config.ts"),
    `import { packagePolicy } from ${JSON.stringify(policyEntry)}; export default ${declaration};`,
  );
  await Promise.all(
    files.map(async ([file, content]) => {
      const target = path.join(packageDirectory, "src", file);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }),
  );
}

async function nativeGraph() {
  await writePackage("packages/service", 'packagePolicy().publicModule("api", ["internal.ts"])', [
    ["api/internal.ts", "export {};"],
    ["api/index.ts", "export {};"],
  ]);
  await writePackage("packages/consumer", 'packagePolicy().files("main.ts")', [
    ["main.ts", 'import "../../service/src/api/internal.ts";'],
  ]);

  const config = await projectPolicy({ root: fixture.root })
    .package("packages/service")
    .package("packages/consumer")
    .build();

  const result = await cruise(["packages/service/src", "packages/consumer/src"], {
    ...config.options,
    ruleSet: config,
    validate: true,
  });

  return resultSchema.parse(result.output);
}

async function selectedGraph() {
  await writePackage("packages/registered", 'packagePolicy().files("main.ts")', [["main.ts", "export {};"]]);
  await writePackage("packages/ignored", "42", []);

  const config = await projectPolicy({ root: fixture.root }).package("packages/registered").build();
  const result = await cruise(["packages/registered/src"], { ...config.options, ruleSet: config, validate: true });

  return resultSchema.parse(result.output);
}

async function snapshotGraphs() {
  const policy = projectPolicy({ root: fixture.root }).package("packages/first");
  const firstBuild = policy.build();

  policy.package("packages/second");

  const first = await firstBuild;
  const second = await policy.build();
  const entries = ["packages/first/src", "packages/second/src"];
  const firstResult = await cruise(entries, { ...first.options, ruleSet: first, validate: true });
  const secondResult = await cruise(entries, { ...second.options, ruleSet: second, validate: true });

  return { first: resultSchema.parse(firstResult.output), second: resultSchema.parse(secondResult.output) };
}

async function buildSnapshots() {
  await writePackage("packages/first", 'packagePolicy().files("main.ts")', [["main.ts", "export {};"]]);
  await writePackage("packages/second", 'packagePolicy().files("main.ts")', [["main.ts", "export {};"]]);

  return await snapshotGraphs();
}

const nativeViolations = [
  {
    from: "packages/consumer/src/main.ts",
    rule: { name: "no-module-implementation-imports:packages/service/src/api" },
    to: "packages/service/src/api/internal.ts",
  },
];

async function createFixture() {
  const directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-project-"));

  fixture.root = await realpath(directory);
  await writeFile(path.join(fixture.root, "package.json"), JSON.stringify({ type: "module" }));
}

describe(projectPolicy, () => {
  beforeEach(createFixture);

  afterEach(async () => {
    await rm(fixture.root, { force: true, recursive: true });
  });

  test.each(["", ".", "packages/project"])("rejects relative root %j", (root) => {
    expect(() => projectPolicy({ root })).toThrow("The dependency policy project root must be an absolute directory");
  });

  test.each(["../outside", "/absolute", "packages/*", "packages/../example"])(
    "rejects registration %j",
    (directory) => {
      expect(() => projectPolicy({ root: fixture.root }).package(directory)).toThrow(TypeError);
    },
  );

  test.each(overlaps)("rejects overlapping registrations $first and $second", ({ first, second }) => {
    const policy = projectPolicy({ root: fixture.root }).package(first);

    expect(() => policy.package(second)).toThrow("Duplicate or overlapping directories");
  });

  test("builds a native policy for registered packages", async () => {
    const graph = await nativeGraph();

    expect(graph.summary.violations).toStrictEqual(nativeViolations);
  });

  test("ignores unregistered invalid configurations", async () => {
    const graph = await selectedGraph();

    expect(graph.summary.violations).toStrictEqual([]);
  });

  test("snapshots registrations when a build starts", async () => {
    const graphs = await buildSnapshots();

    expect(graphs.first.summary.violations).toStrictEqual([]);
    expect(graphs.second.modules.map((module) => module.source)).toStrictEqual([
      "packages/first/src/main.ts",
      "packages/second/src/main.ts",
    ]);
  });
});
