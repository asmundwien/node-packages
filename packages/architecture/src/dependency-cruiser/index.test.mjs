import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import extractDepcruiseOptions from "dependency-cruiser/config-utl/extract-depcruise-options";
import { describe, expect, test } from "vitest";

import { compileArchitecture } from "./index.mjs";

/**
@typedef {{ children: Declaration[], path: string, visibility: 'public' | 'private' }} Declaration
*/

/**
@type {Declaration}
*/
const declarationTree = {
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
@param {import('dependency-cruiser').IConfiguration} config
@param {Readonly<Record<string, string>>} files
@returns {Promise<string>}
*/
async function writeFixture(directory, config, files) {
  await symlink(new URL("../../node_modules", import.meta.url), path.join(directory, "node_modules"), "dir");
  await writeSource(directory, "package.json", JSON.stringify({ type: "module" }));
  await Promise.all(Object.entries(files).map(([name, contents]) => writeSource(directory, name, contents)));
  const configPath = path.join(directory, ".dependency-cruiser.json");
  await writeFile(configPath, JSON.stringify(config));

  return configPath;
}

/**
@param {import('dependency-cruiser').IConfiguration} config
@param {Readonly<Record<string, string>>} files
@returns {Promise<import('dependency-cruiser').ICruiseResult>}
*/
async function cruiseFiles(config, files) {
  const temporaryDirectory = await mkdtemp(path.join(tmpdir(), "architecture-compiler-"));
  const directory = await realpath(temporaryDirectory);

  try {
    const configPath = await writeFixture(directory, config, files);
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
function importingFiles(from, to) {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  const specifier = relative.startsWith(".") ? relative : `./${relative}`;

  return {
    [from]: `import { value } from ${JSON.stringify(specifier)}; export { value };`,
    [to]: "export const value = 1;",
  };
}

/**
@param {import('dependency-cruiser').ICruiseResult} result
@param {string} from
@param {string} to
@returns {import('dependency-cruiser').IDependency | undefined}
*/
function dependencyOf(result, from, to) {
  const source = result.modules.find((module) => module.source === from);

  return source?.dependencies.find((dependency) => dependency.resolved === to);
}

describe("compileArchitecture", () => {
  test.each([...boundaryCases, ...sourceTestCases])("$name", async ({ from, isAllowed, rule, to }) => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), importingFiles(from, to));

    expect(dependencyOf(result, from, to)).toMatchObject({ couldNotResolve: false, resolved: to, valid: isAllowed });
    expect(result.summary.violations.map((violation) => violation.rule.name)).toStrictEqual(rule ? [rule] : []);
  });

  test("excludes imports outside src from the validated graph", async () => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), sourceOnlyFiles);
    const sources = result.modules.map((module) => module.source).toSorted((left, right) => left.localeCompare(right));

    expect(sources).toStrictEqual(["src/feature/child/index.mjs", "src/feature/index.mjs", "src/index.mjs"]);
    expect(result.summary.violations).toStrictEqual([]);
  });

  test("retains recommended-strict validation", async () => {
    const result = await cruiseFiles(compileArchitecture(declarationTree), cyclicFiles);
    const expectedRule = expect.objectContaining({ name: "no-circular", severity: "error" });

    expect(result.summary.violations.map(({ rule }) => rule)).toContainEqual(expectedRule);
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
