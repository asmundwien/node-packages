import { describe, expect, test } from "vitest";

import { moduleSelectors } from "./index.ts";

import type { ModuleSelectors } from "./index.ts";

const literalCases = [
  { collision: "featureXv1legacy", name: "feature.v1+(legacy)$" },
  { collision: "feature1legacy", name: "feature[1]*{legacy}" },
];

const collisionDirectories = ["src/feature-extra", "src/features", "other/src/feature"];

const childCases = [
  { file: "child/index.mjs", isOwned: false },
  { file: "child/internal/implementation.mjs", isOwned: false },
  { file: "child-extra/implementation.mjs", isOwned: true },
  { file: "children/implementation.mjs", isOwned: true },
  { file: "implementation.mjs", isOwned: true },
];

const extensions = ["mjs", "ts", "mts", "cts", "js", "cjs", "jsx", "tsx"];

const nonEntries = [
  "index.json",
  "index.vue",
  "index.tsx.bak",
  "index.MJS",
  "index-helper.mjs",
  "index.test.mjs",
  "indexmjs",
  "nested/index.mjs",
];

function matches(
  selectors: ModuleSelectors,
  file: string,
): { entry: boolean; implementation: boolean; owner: boolean } {
  const entryPattern = new RegExp(selectors.entry, "u");
  const implementationPattern = new RegExp(selectors.implementation, "u");
  const ownerPattern = new RegExp(selectors.owner, "u");

  return {
    entry: entryPattern.test(file),
    implementation: implementationPattern.test(file),
    owner: ownerPattern.test(file),
  };
}

const entry = { entry: true, implementation: false, owner: true };
const implementation = { entry: false, implementation: true, owner: true };
const excluded = { entry: false, implementation: false, owner: false };

describe(moduleSelectors, () => {
  test.each(literalCases)("matches literal module punctuation in $name", ({ collision, name }) => {
    const selectors = moduleSelectors({ children: [], path: `src/${name}` });

    expect(matches(selectors, `src/${name}/index.mjs`)).toStrictEqual(entry);
    expect(matches(selectors, `src/${name}/implementation.mjs`)).toStrictEqual(implementation);
    expect(matches(selectors, `src/${collision}/index.mjs`)).toStrictEqual(excluded);
  });

  test.each(collisionDirectories)("does not own directory collision %s", (directory) => {
    const selectors = moduleSelectors({ children: [], path: "src/feature" });

    expect(matches(selectors, `${directory}/index.mjs`)).toStrictEqual(excluded);
    expect(matches(selectors, `${directory}/implementation.mjs`)).toStrictEqual(excluded);
  });

  test.each(childCases)("sets ownership of $file to $isOwned", ({ file, isOwned }) => {
    const selectors = moduleSelectors({ children: [{ path: "src/feature/child" }], path: "src/feature" });

    expect(matches(selectors, `src/feature/${file}`)).toStrictEqual(isOwned ? implementation : excluded);
  });

  test.each(literalCases)("excludes literal child punctuation in $name", ({ collision, name }) => {
    const selectors = moduleSelectors({ children: [{ path: `src/feature/${name}` }], path: "src/feature" });

    expect(matches(selectors, `src/feature/${name}/internal/file.mjs`)).toStrictEqual(excluded);
    expect(matches(selectors, `src/feature/${collision}/file.mjs`)).toStrictEqual(implementation);
    expect(matches(selectors, `src/feature/${name}-extra/file.mjs`)).toStrictEqual(implementation);
  });

  test.each(extensions)("recognizes exactly index.%s as an entry", (extension) => {
    const selectors = moduleSelectors({ children: [], path: "src/feature" });

    expect(matches(selectors, `src/feature/index.${extension}`)).toStrictEqual(entry);
  });

  test.each(nonEntries)("treats %s as implementation rather than entry", (file) => {
    const selectors = moduleSelectors({ children: [], path: "src/feature" });

    expect(matches(selectors, `src/feature/${file}`)).toStrictEqual(implementation);
  });
});
