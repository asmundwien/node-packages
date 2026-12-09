import { describe, expect, test } from "vitest";

import { architecture } from "./index.ts";
import { cruiseFiles, declaredArchitecture, dependencyOf, importingFiles } from "./test/index.ts";

const invalidNames = ["", ".", "..", "parent/child", String.raw`parent\child`, "nul\0name"];
const snapshotEdge = { from: "src/index.mjs", to: "src/feature/implementation.mjs" };
const typeOnlyEdge = { from: "src/feature/sibling/index.ts", to: "src/feature/child/index.ts" };

const typeOnlyFiles = {
  [typeOnlyEdge.from]: "import type { Value } from '../child/index.ts'; export type { Value };",
  [typeOnlyEdge.to]: "export interface Value { readonly count: number }",
};

const ownershipCases = [
  {
    from: "src/feature/index.mjs",
    isAllowed: true,
    name: "a parent can import its direct private child's entry",
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/sibling/index.mjs",
    isAllowed: false,
    name: "a sibling cannot import a private sibling's entry",
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "a parent cannot import a child's implementation",
    to: "src/feature/child/implementation.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "a grandparent cannot import a private grandchild's entry",
    to: "src/feature/child/grandchild/index.mjs",
  },
  {
    from: "src/feature/child/index.mjs",
    isAllowed: true,
    name: "a child can import its own private child's entry",
    to: "src/feature/child/grandchild/index.mjs",
  },
  {
    from: "src/feature/child/implementation.mjs",
    isAllowed: true,
    name: "a private module can import its own entry",
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/helpers/deep/caller.mjs",
    isAllowed: true,
    name: "undeclared directories keep their nearest owner's implementation access",
    to: "src/feature/implementation.mjs",
  },
  {
    from: "src/feature/helpers/caller.mjs",
    isAllowed: true,
    name: "undeclared directories keep their nearest owner's private child access",
    to: "src/feature/child/index.mjs",
  },
  {
    from: "src/feature/child/grandchild/index.mjs",
    isAllowed: false,
    name: "a nested caller cannot inherit its ancestor's private child access",
    to: "src/feature/sibling/index.mjs",
  },
  {
    from: "src/feature/child/index.mjs",
    isAllowed: false,
    name: "a child cannot import its parent's implementation",
    to: "src/feature/implementation.mjs",
  },
  {
    from: "src/other/index.mjs",
    isAllowed: false,
    name: "a public child's implementation remains private",
    to: "src/feature/public-child/implementation.mjs",
  },
  {
    from: "src/other/nested/index.mjs",
    isAllowed: true,
    name: "an unrelated nested owner can import a public entry",
    to: "src/feature/public-child/index.mjs",
  },
  {
    from: "src/other/index.mjs",
    isAllowed: true,
    name: "a public entry stays public beneath private ancestors",
    to: "src/feature/child/public-grandchild/index.mjs",
  },
  {
    from: "src/index.mjs",
    isAllowed: true,
    name: "the root owner can import a public entry",
    to: "src/feature/index.mjs",
  },
  {
    from: "src/helpers/caller.mjs",
    isAllowed: true,
    name: "the root owner can import its direct private child's entry",
    to: "src/root-private/index.mjs",
  },
  {
    from: "src/other/index.mjs",
    isAllowed: false,
    name: "another root child cannot import a private root child's entry",
    to: "src/root-private/index.mjs",
  },
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "a child cannot import the root owner's implementation",
    to: "src/helpers/implementation.mjs",
  },
  {
    from: "src/index.mjs",
    isAllowed: true,
    name: "the root owner's implementation is accessible within the root owner",
    to: "src/helpers/implementation.mjs",
  },
  ...["mjs", "ts", "mts", "cts", "js", "cjs", "jsx", "tsx"].map((extension) => {
    return {
      from: "src/feature/index.mjs",
      isAllowed: true,
      name: `resolves a private index.${extension} entry through dependency-cruiser`,
      to: `src/feature/child/index.${extension}`,
    };
  }),
  {
    from: "src/feature/index.mjs",
    isAllowed: false,
    name: "does not expose an index-prefixed implementation file",
    to: "src/feature/child/index-helper.mjs",
  },
];

async function testPrivateLeafOwnership(name: string): Promise<(boolean | undefined)[]> {
  const config = architecture().privateModules("first", "second").publicModule("other").build();
  const to = `src/${name}/index.mjs`;
  const sources = ["src/index.mjs", "src/other/index.mjs"];

  const validities = await Promise.all(
    sources.map(async (from) => {
      const result = await cruiseFiles(config, importingFiles(from, to));

      return dependencyOf(result, { from, to })?.valid;
    }),
  );

  return validities;
}

describe("architecture builder", () => {
  test.each(["first", "second"])("bulk private leaf %s permits only its parent owner", async (name) => {
    await expect(testPrivateLeafOwnership(name)).resolves.toStrictEqual([true, false]);
  });

  test.each(ownershipCases)("$name", async ({ from, isAllowed, to }) => {
    const result = await cruiseFiles(declaredArchitecture(), importingFiles(from, to));
    const dependency = dependencyOf(result, { from, to });

    expect(dependency).toMatchObject({ couldNotResolve: false, resolved: to, valid: isAllowed });
    expect(result.summary.error).toBe(Number(!isAllowed));
  });

  test("type-only imports cannot cross a private sibling boundary", async () => {
    const result = await cruiseFiles(declaredArchitecture(), typeOnlyFiles);
    const dependency = dependencyOf(result, typeOnlyEdge);

    expect(dependency).toMatchObject({ couldNotResolve: false, resolved: typeOnlyEdge.to, valid: false });
    expect(result.summary.error).toBe(1);
  });

  test("later declarations do not change previous builds or other builders", async () => {
    const builder = architecture();
    const beforeDeclaration = builder.build();
    builder.privateModule("feature");
    const configs = [beforeDeclaration, builder.build(), architecture().build()];
    const files = importingFiles(snapshotEdge.from, snapshotEdge.to);
    const results = await Promise.all(configs.map(async (config) => await cruiseFiles(config, files)));
    const validities = results.map((result) => dependencyOf(result, snapshotEdge)?.valid);

    expect(validities).toStrictEqual([true, false, true]);
  });

  test.each(invalidNames)("rejects an invalid directory segment %j", (name) => {
    expect(() => architecture().publicModule(name)).toThrow(Error);
    expect(() => architecture().privateModule(name)).toThrow(Error);
    expect(() => architecture().privateModules("valid", name)).toThrow(Error);
  });

  test("rejects duplicate sibling names across visibilities", () => {
    const publicFirst = architecture().publicModule("feature");
    const privateFirst = architecture().privateModule("feature");

    expect(() => publicFirst.privateModule("feature")).toThrow(Error);
    expect(() => privateFirst.publicModule("feature")).toThrow(Error);
    expect(() => publicFirst.privateModules("feature")).toThrow(Error);
    expect(() => architecture().privateModules("feature", "feature")).toThrow(Error);
  });
});
