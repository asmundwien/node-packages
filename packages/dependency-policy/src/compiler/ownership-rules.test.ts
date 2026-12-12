import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { z } from "zod";

import { ownershipRules } from "./ownership-rules.ts";

const checkedSources = "^packages/(?:service|consumer)/src/";

const source = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        { files: [], modules: [], path: "cache", visibility: "private" },
        { files: [], modules: [], path: "transport", visibility: "public" },
      ],
      path: "api",
      visibility: "public",
    },
    { files: [], modules: [], path: "client", visibility: "public" },
    { files: [], modules: [], path: "storage", visibility: "private" },
  ],
  path: "packages/service/src",
} satisfies Parameters<typeof ownershipRules>[0]["source"];

const dependencySchema = z.object({ couldNotResolve: z.boolean(), resolved: z.string() });
const moduleSchema = z.object({ dependencies: z.array(dependencySchema), source: z.string() });
const violationSchema = z.object({ from: z.string(), rule: z.object({ name: z.string() }), to: z.string() });

const resultSchema = z.object({
  modules: z.array(moduleSchema),
  summary: z.object({ violations: z.array(violationSchema) }),
});

const fixture = { root: "" };

const accepted = [
  { from: "packages/consumer/src/main.ts", name: "another package", to: "packages/service/src/api/index.ts" },
  { from: "packages/service/src/client/main.ts", name: "a sibling module", to: "packages/service/src/api/index.ts" },
  { from: "packages/service/src/api/main.ts", name: "the same owner", to: "packages/service/src/api/internal.ts" },
  {
    from: "packages/service/src/api/helpers/main.ts",
    name: "an undeclared directory",
    to: "packages/service/src/api/internal.ts",
  },
  { from: "packages/service/src/main.ts", name: "the source owner", to: "packages/service/src/storage/index.ts" },
  {
    from: "packages/service/src/api/main.ts",
    name: "the immediate module owner",
    to: "packages/service/src/api/cache/index.ts",
  },
  {
    from: "packages/service/src/api/cache/main.ts",
    name: "the private module itself",
    to: "packages/service/src/api/cache/index.ts",
  },
  {
    from: "packages/service/src/client/main.ts",
    name: "a descendant using the source entry",
    to: "packages/service/src/index.ts",
  },
];

const rejected = [
  {
    from: "packages/consumer/src/main.ts",
    name: "another package using source implementation",
    rule: "no-source-implementation-imports:packages/service/src",
    to: "packages/service/src/internal.ts",
  },
  {
    from: "packages/consumer/src/main.ts",
    name: "another package",
    rule: "no-module-implementation-imports:packages/service/src/api",
    to: "packages/service/src/api/internal.ts",
  },
  {
    from: "packages/service/src/main.ts",
    name: "an enclosing owner",
    rule: "no-module-implementation-imports:packages/service/src/api",
    to: "packages/service/src/api/internal.ts",
  },
  {
    from: "packages/service/src/client/main.ts",
    name: "a sibling module",
    rule: "no-private-module-access:packages/service/src/storage",
    to: "packages/service/src/storage/index.ts",
  },
  {
    from: "packages/consumer/src/main.ts",
    name: "another package using a private entry",
    rule: "no-private-module-access:packages/service/src/storage",
    to: "packages/service/src/storage/index.ts",
  },
  {
    from: "packages/service/src/main.ts",
    name: "a grandparent",
    rule: "no-private-module-access:packages/service/src/api/cache",
    to: "packages/service/src/api/cache/index.ts",
  },
  {
    from: "packages/service/src/api/transport/main.ts",
    name: "a nested sibling",
    rule: "no-private-module-access:packages/service/src/api/cache",
    to: "packages/service/src/api/cache/index.ts",
  },
  {
    from: "packages/service/src/client/main.ts",
    name: "a descendant using source implementation",
    rule: "no-source-implementation-imports:packages/service/src",
    to: "packages/service/src/internal.ts",
  },
];

async function inspectImport(
  from: string,
  to: string,
  options: { readonly isTypeOnly?: boolean; readonly form?: string } = {},
) {
  const { isTypeOnly = false, form = "import" } = options;
  const dependency = `./${path.posix.relative(path.posix.dirname(from), to)}`;

  const statement =
    form === "reexport"
      ? `export { Value } from ${JSON.stringify(dependency)};`
      : form === "dynamic"
        ? `void import(${JSON.stringify(dependency)});`
        : `import ${isTypeOnly ? "type" : ""} { Value } from ${JSON.stringify(dependency)};`;

  const files = [
    [from, statement],
    [to, "export class Value {}"],
  ] satisfies readonly (readonly [string, string])[];

  await Promise.all(
    files.map(async ([file, content]) => {
      const target = path.join(fixture.root, file);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }),
  );

  const config = {
    forbidden: ownershipRules({ checkedSources, source }),
    options: { baseDir: fixture.root, tsPreCompilationDeps: true },
  };

  const result = await cruise([from], { ...config.options, ruleSet: config, validate: true });

  return resultSchema.parse(result.output);
}

describe(ownershipRules, () => {
  beforeEach(async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-ownership-"));

    fixture.root = await realpath(directory);
    await writeFile(path.join(fixture.root, "package.json"), JSON.stringify({ type: "module" }));
  });

  afterEach(async () => {
    await rm(fixture.root, { force: true, recursive: true });
  });

  test.each(accepted)("permits an import by $name", async ({ from, to }) => {
    const graph = await inspectImport(from, to);

    expect(graph.modules.find((module) => module.source === from)?.dependencies).toContainEqual({
      couldNotResolve: false,
      resolved: to,
    });
    expect(graph.summary.violations).toStrictEqual([]);
  });

  describe.each([{ isTypeOnly: false }, { isTypeOnly: true }, { form: "reexport" }, { form: "dynamic" }])(
    "dependency form: %j",
    (options) => {
      test.each(rejected)("rejects an import by $name", async ({ from, rule, to }) => {
        const graph = await inspectImport(from, to, options);

        expect(graph.summary.violations).toStrictEqual([{ from, rule: { name: rule }, to }]);
      });
    },
  );

  test.each(["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs", "d.ts", "d.mts", "d.cts"])(
    "recognizes the public index.%s entry",
    async (extension) => {
      const to = `packages/service/src/api/index.${extension}`;
      const graph = await inspectImport("packages/consumer/src/main.ts", to);

      expect(graph.modules.map((module) => module.source)).toContain(to);
      expect(graph.summary.violations).toStrictEqual([]);
    },
  );
});
