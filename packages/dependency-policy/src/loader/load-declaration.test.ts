import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { afterEach, beforeEach, describe, expect, test } from "vitest";

import { loadDeclaration } from "./load-declaration.ts";

const policyModule = pathToFileURL(path.resolve(import.meta.dirname, "../declaration/package-policy.ts")).href;
const domainModule = pathToFileURL(path.resolve(import.meta.dirname, "../declaration/domain.ts")).href;

const fixture = { directory: "" };

async function writeConfig(options: { readonly directory: string; readonly source: string }): Promise<void> {
  await writeFile(path.join(options.directory, "dependency-policy.config.ts"), options.source);
}

function policyConfig(expression: string): string {
  return `import { packagePolicy } from ${JSON.stringify(policyModule)};
export default ${expression};`;
}

function declarationConfig(expression: string): string {
  return `import { declarationKey } from ${JSON.stringify(domainModule)};
export default { [declarationKey]: ${expression} };`;
}

async function createFixture(): Promise<void> {
  const created = await mkdtemp(path.join(tmpdir(), "dependency-policy-declaration-"));

  fixture.directory = await realpath(created);

  await writeFile(path.join(fixture.directory, "package.json"), JSON.stringify({ type: "module" }));
}

async function removeFixture(): Promise<void> {
  await rm(fixture.directory, { force: true, recursive: true });
}

const validDeclarations = [
  {
    declaration: {
      files: [],
      modules: [
        {
          files: [],
          modules: [
            {
              files: [],
              modules: [{ files: [], modules: [], path: "internal", visibility: "private" }],
              path: "api",
              visibility: "public",
            },
            { files: [], modules: [], path: "implementation", visibility: "private" },
          ],
          path: "src",
          visibility: "public",
        },
        { files: [], modules: [], path: "scripts", visibility: "private" },
      ],
    },
    name: "nested public package declarations in declaration order",
    source: policyConfig(`packagePolicy()
      .publicModule("src", (scope) => {
        scope.publicModule("api", (api) => {
          api.module("internal");
        });
        scope.module("implementation");
      })
      .module("scripts")`),
  },
  {
    declaration: { files: [], modules: [] },
    name: "an empty public package declaration",
    source: policyConfig("packagePolicy()"),
  },
  {
    declaration: {
      files: [],
      modules: [
        {
          files: [],
          modules: [{ files: [], modules: [], path: "api/internal", visibility: "private" }],
          path: "src/components",
          visibility: "public",
        },
      ],
    },
    name: "a recursively normalized declaration snapshot",
    source: declarationConfig(`{ files: [], modules: [{
      files: [], modules: [{ files: [], modules: [], path: "api//internal/", visibility: "private" }],
      path: "src\\\\components//",
      visibility: "public"
    }] }`),
  },
] as const;

const invalidDeclarations = [
  { cause: { name: "ZodError" }, name: "a missing default export", source: "export const unrelated = true;" },
  { cause: { name: "ZodError" }, name: "a null default export", source: "export default null;" },
  {
    cause: { name: "ZodError" },
    name: "a missing declaration symbol",
    source: "export default { files: [], modules: [] };",
  },
  {
    cause: { name: "ZodError" },
    name: "non-array modules",
    source: declarationConfig('{ files: [], modules: "src" }'),
  },
  {
    cause: { name: "ZodError" },
    name: "invalid visibility",
    source: declarationConfig(
      '{ files: [], modules: [{ files: [], modules: [], path: "src", visibility: "protected" }] }',
    ),
  },
  {
    cause: { name: "ZodError" },
    name: "a malformed nested declaration",
    source: declarationConfig(
      '{ files: [], modules: [{ files: [], modules: [{ files: [], modules: [], path: 42, visibility: "private" }], path: "src", visibility: "public" }] }',
    ),
  },
  {
    cause: {
      cause: { message: "original failure", name: "TypeError" },
      message: "configuration execution failed",
      name: "Error",
    },
    name: "an execution failure with its original cause",
    source: 'throw new Error("configuration execution failed", { cause: new TypeError("original failure") });',
  },
  {
    cause: { message: 'Invalid literal relative directory "../outside"', name: "TypeError" },
    name: "an escaping snapshot module path",
    source: declarationConfig(
      '{ files: [], modules: [{ files: [], modules: [], path: "../outside", visibility: "private" }] }',
    ),
  },
  {
    cause: { message: 'Duplicate or overlapping directories "src" and "src/internal"', name: "TypeError" },
    name: "overlapping normalized snapshot module paths",
    source: declarationConfig(
      '{ files: [], modules: [{ files: [], modules: [], path: "src//", visibility: "public" }, { files: [], modules: [], path: "src/internal", visibility: "private" }] }',
    ),
  },
] as const;

describe(loadDeclaration, () => {
  beforeEach(createFixture);

  afterEach(removeFixture);

  test.each(validDeclarations)("loads $name", async ({ declaration, source }) => {
    await writeConfig({ directory: fixture.directory, source });

    await expect(loadDeclaration(fixture.directory)).resolves.toStrictEqual(declaration);
  });

  test("reports a missing configuration with package and configuration context", async () => {
    const loading = loadDeclaration(fixture.directory);

    await expect(loading).rejects.toMatchObject({
      message: `Cannot load dependency policy for package ${fixture.directory} from ${path.join(fixture.directory, "dependency-policy.config.ts")}`,
    });
    await expect(loading).rejects.toHaveProperty("cause");
  });

  test.each(invalidDeclarations)("rejects $name with package context and cause", async ({ cause, source }) => {
    await writeConfig({ directory: fixture.directory, source });

    await expect(loadDeclaration(fixture.directory)).rejects.toMatchObject({
      cause,
      message: `Cannot load dependency policy for package ${fixture.directory} from ${path.join(fixture.directory, "dependency-policy.config.ts")}`,
    });
  });
});
