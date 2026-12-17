import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { z } from "zod";

import { compilePolicy } from "./index.ts";

type RegisteredPackage = Parameters<typeof compilePolicy>[0]["packages"][number];

const packages: readonly RegisteredPackage[] = [
  {
    declaration: {
      files: [],
      modules: [
        { files: [], modules: [], path: "api", visibility: "public" },
        { files: [], modules: [], path: "client", visibility: "public" },
      ],
    },
    path: "packages/service",
  },
  {
    declaration: {
      files: [],
      modules: [
        { files: [], modules: [], path: "one", visibility: "public" },
        { files: [], modules: [], path: "two", visibility: "public" },
      ],
    },
    path: "packages/consumer",
  },
];

const moduleSchema = z.object({ source: z.string() });
const violationSchema = z.object({ rule: z.object({ name: z.string() }) });

const resultSchema = z.object({
  modules: z.array(moduleSchema),
  summary: z.object({ violations: z.array(violationSchema) }),
});

const fixture = { root: "" };

const folderGraphs = [
  {
    files: [
      ["packages/consumer/src/main.ts", 'import "../../service/src/api/index.ts";'],
      ["packages/consumer/src/index.ts", "export {};"],
      ["packages/service/src/api/main.ts", 'import "../../../consumer/src/index.ts";'],
      ["packages/service/src/api/index.ts", "export {};"],
    ],
    name: "rejects a cross-package folder cycle without a file cycle",
    violations: ["no-cross-package-folder-cycles-packages/consumer", "no-cross-package-folder-cycles-packages/service"],
  },
  {
    files: [
      ["packages/consumer/src/one/main.ts", 'import "../../../service/src/api/index.ts";'],
      ["packages/consumer/src/two/index.ts", "export {};"],
      ["packages/service/src/client/main.ts", 'import "../../../consumer/src/two/index.ts";'],
      ["packages/service/src/api/index.ts", "export {};"],
    ],
    name: "permits opposing imports between unrelated folders",
    violations: [],
  },
  {
    files: [
      ["packages/consumer/src/main.ts", 'import "../../service/src/api/internal.test.ts";'],
      ["packages/service/src/api/internal.test.ts", "export {};"],
    ],
    name: "applies ownership rules and source rules together",
    violations: ["no-module-implementation-imports:packages/service/src/api"],
  },
] satisfies readonly {
  readonly files: readonly (readonly [string, string])[];
  readonly name: string;
  readonly violations: readonly string[];
}[];

async function inspectGraph(
  files: readonly (readonly [string, string])[],
  registrations: readonly RegisteredPackage[] = packages,
  entries?: readonly string[],
) {
  await Promise.all(
    files.map(async ([file, content]) => {
      const target = path.join(fixture.root, file);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }),
  );

  const config = compilePolicy({ packages: registrations, root: fixture.root });

  const result = await cruise(entries?.slice() ?? registrations.map((registration) => `${registration.path}/src`), {
    ...config.options,
    ruleSet: config,
    validate: true,
  });

  return resultSchema.parse(result.output);
}

describe(compilePolicy, () => {
  beforeEach(async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-compiler-"));

    fixture.root = await realpath(directory);
  });

  afterEach(async () => {
    await rm(fixture.root, { force: true, recursive: true });
  });

  test.each(folderGraphs)("$name", async ({ files, violations }) => {
    const graph = await inspectGraph(files);
    const names = graph.summary.violations.map((violation) => violation.rule.name);

    expect(names.toSorted((left, right) => left.localeCompare(right))).toStrictEqual(violations);
  });

  test("leaves the selected graph visible without registered ownership", async () => {
    const graph = await inspectGraph(
      [
        ["unregistered/src/main.ts", 'import "./value.test.ts";'],
        ["unregistered/src/value.test.ts", "export {};"],
      ],
      [],
      ["unregistered/src"],
    );

    expect(graph.modules.map((module) => module.source)).toContain("unregistered/src/main.ts");
    expect(graph.summary.violations).toStrictEqual([]);
  });

  test("retains and rejects an unregistered imported source", async () => {
    const graph = await inspectGraph(
      [
        ["packages/consumer/src/main.ts", 'import "../../unregistered/src/index.ts";'],
        ["packages/unregistered/src/index.ts", "export {};"],
      ],
      packages,
      ["packages/consumer/src"],
    );

    expect(graph.modules.map((module) => module.source)).toContain("packages/unregistered/src/index.ts");
    expect(graph.summary.violations.map((violation) => violation.rule.name)).toStrictEqual([
      "no-unregistered-source-dependencies",
    ]);
  });
});
