import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import extractDepcruiseOptions from "dependency-cruiser/config-utl/extract-depcruise-options";
import { describe, expect, test } from "vitest";

import { compileArchitecture } from "./index.ts";

import type { ModuleDeclaration } from "./index.ts";
import type { IConfiguration, ICruiseResult, IDependency } from "dependency-cruiser";

interface Declaration extends Omit<ModuleDeclaration, "children"> {
  children: Declaration[];
}

const declarationTree: Declaration = {
  children: [
    {
      children: [
        {
          children: [{ children: [], path: "src/feature/child/grandchild", visibility: "private" }],
          path: "src/feature/child",
          visibility: "private",
        },
        { children: [], path: "src/feature/sibling", visibility: "private" },
      ],
      path: "src/feature",
      visibility: "public",
    },
    { children: [], path: "src/feature+tools", visibility: "public" },
  ],
  path: "src",
  visibility: "public",
};

const boundaryCases = [
  {
    from: "src/feature/sibling/index.mjs",
    isAllowed: false,
    name: "rejects a sibling's import of a private entry",
    rule: "private-module-parent-only:src/feature/child",
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: true,
    name: "allows a direct parent to import its private child's entry",
    rule: undefined,
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "rejects a grandparent's import of a private grandchild entry",
    rule: "private-module-parent-only:src/feature/child/grandchild",
    to: "src/feature/child/grandchild/index.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "rejects a parent's import of its child's implementation",
    rule: "module-entry-only:src/feature/child",
    to: "src/feature/child/implementation.mjs",
  },
  {
    from: "src/index.mjs",
    isAllowed: false,
    name: "enforces literal module paths for mixed-extension imports",
    rule: "module-entry-only:src/feature+tools",
    to: "src/feature+tools/implementation.ts",
  },
  {
    from: "src/index.mjs",
    isAllowed: true,
    name: "allows undeclared root implementation imports",
    rule: undefined,
    to: "src/helpers/implementation.mjs",
  },
];

const sourceTestCases = [
  { from: "src/index.mjs", isAllowed: false, to: "src/helper.test.mjs" },
  { from: "src/index.ts", isAllowed: false, to: "src/helper.test.ts" },
  { from: "src/index.test.mjs", isAllowed: true, to: "src/helper.test.mjs" },
].map((edge) => {
  return {
    ...edge,
    name: `validates source/test imports from ${edge.from} to ${edge.to}`,
    rule: edge.isAllowed ? undefined : "not-to-test",
  };
});

const sourceOnlyFiles = {
  "scripts/utility.mjs": "export { value } from '../src/feature/child/index.mjs';",
  "src/feature/child/index.mjs": "export const value = 1;",
  "src/feature/index.mjs": "export { value } from './child/index.mjs';",
  "src/index.mjs": "import { value } from './feature/index.mjs'; import '../scripts/utility.mjs'; export { value };",
};

const cyclicFiles = {
  "src/dependency.mjs": "import { root } from './index.mjs'; export const value = root;",
  "src/index.mjs": "import { value } from './dependency.mjs'; export const root = value;",
};

async function writeSource(directory: string, name: string, contents: string): Promise<void> {
  const filename = path.join(directory, name);
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, contents);
}

async function writeFixture(
  directory: string,
  config: IConfiguration,
  files: Readonly<Record<string, string>>,
): Promise<string> {
  await symlink(new URL("../../node_modules", import.meta.url), path.join(directory, "node_modules"), "dir");
  await writeSource(directory, "package.json", JSON.stringify({ type: "module" }));
  await Promise.all(
    Object.entries(files).map(async ([name, contents]) => {
      await writeSource(directory, name, contents);
    }),
  );
  const configPath = path.join(directory, ".dependency-cruiser.json");
  await writeFile(configPath, JSON.stringify(config));

  return configPath;
}

async function cruiseFiles(config: IConfiguration, files: Readonly<Record<string, string>>): Promise<ICruiseResult> {
  const temporaryDirectory = await mkdtemp(path.join(tmpdir(), "architecture-compiler-"));
  const directory = await realpath(temporaryDirectory);

  try {
    const configPath = await writeFixture(directory, config, files);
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

function importingFiles(from: string, to: string): Record<string, string> {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  const specifier = relative.startsWith(".") ? relative : `./${relative}`;

  return {
    [from]: `import { value } from ${JSON.stringify(specifier)}; export { value };`,
    [to]: "export const value = 1;",
  };
}

function dependencyOf(result: ICruiseResult, from: string, to: string): IDependency | undefined {
  const source = result.modules.find((module) => module.source === from);

  return source?.dependencies.find((dependency) => dependency.resolved === to);
}

describe(compileArchitecture, () => {
  test.each([...boundaryCases, ...sourceTestCases])("$name", async ({ from, isAllowed, rule, to }) => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), importingFiles(from, to));

    expect(dependencyOf(result, from, to)).toMatchObject({ couldNotResolve: false, resolved: to, valid: isAllowed });
    expect(result.summary.violations.map((violation) => violation.rule.name)).toStrictEqual(
      rule === undefined ? [] : [rule],
    );
  });

  test("excludes imports outside src from the validated graph", async () => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), sourceOnlyFiles);
    const sources = result.modules.map((module) => module.source).toSorted((left, right) => left.localeCompare(right));

    expect(sources).toStrictEqual(["src/feature/child/index.mjs", "src/feature/index.mjs", "src/index.mjs"]);
    expect(result.summary.violations).toStrictEqual([]);
  });

  test("retains recommended-strict validation", async () => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), cyclicFiles);

    expect(result.summary.violations.map(({ rule }) => rule)).toContainEqual(
      expect.objectContaining({ name: "no-circular", severity: "error" }),
    );
  });

  test("does not mutate declarations or retain them in compiled rules", async () => {
    const declaration = structuredClone(declarationTree);
    const before = structuredClone(declaration);
    const config = compileArchitecture(declaration);

    expect(declaration).toStrictEqual(before);

    declaration.children.length = 0;
    const files = importingFiles("src/feature/sibling/index.mjs", "src/feature/child/index.mjs");
    const result = await cruiseFiles(config, files);

    expect(result.summary.violations.map((violation) => violation.rule.name)).toStrictEqual([
      "private-module-parent-only:src/feature/child",
    ]);
  });
});
