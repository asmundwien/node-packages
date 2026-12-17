import { describe, expect, test } from "vitest";

import { alternatives, directoryPattern, entryPattern, ownedPattern } from "./patterns.ts";

const owner = "packages/library.v2+/src";

const alternativeCases = [
  { input: "", matches: false, patterns: [] },
  { input: "packages/library/src/main.ts", matches: false, patterns: [] },
  { input: "first", matches: true, patterns: ["^first$", "^second$"] },
  { input: "second", matches: true, patterns: ["^first$", "^second$"] },
  { input: "first-extra", matches: false, patterns: ["^first$", "^second$"] },
] as const;

const directoryCases = [
  { file: `${owner}/main.ts`, matches: true },
  { file: `${owner}/nested/main.ts`, matches: true },
  { file: `${owner}-other/main.ts`, matches: false },
  { file: "packages/libraryXv222/src/main.ts", matches: false },
  { file: `prefix/${owner}/main.ts`, matches: false },
];

const entryCases = [
  { file: `${owner}/index.ts`, matches: true },
  { file: `${owner}/index.d.mts`, matches: true },
  { file: `${owner}/index.test.ts`, matches: false },
  { file: `${owner}/index.ts.backup`, matches: false },
  { file: `${owner}/nested/index.ts`, matches: false },
  { file: `${owner}/index.json`, matches: false },
  { file: "packages/libraryXv222/src/index.ts", matches: false },
];

const ownerCases = [
  { file: `${owner}/main.ts`, matches: true },
  { file: `${owner}/helpers/main.ts`, matches: true },
  { file: `${owner}/api/main.ts`, matches: false },
  { file: `${owner}/api`, matches: false },
  { file: `${owner}/api-extra/main.ts`, matches: true },
  { file: `${owner}/internal.v2+/main.ts`, matches: false },
  { file: `${owner}/internalXv222/main.ts`, matches: true },
  { file: `prefix/${owner}/main.ts`, matches: false },
];

const modules = [
  { files: [], modules: [], path: "api", visibility: "public" },
  { files: [], modules: [], path: "internal.v2+", visibility: "private" },
] satisfies Parameters<typeof ownedPattern>[0]["modules"];

describe("compiler path patterns", () => {
  describe(alternatives, () => {
    test.each(alternativeCases)("matches $input against $patterns as $matches", ({ input, matches, patterns }) => {
      const pattern = new RegExp(alternatives(patterns), "u");

      expect(pattern.test(input)).toBe(matches);
    });
  });

  describe(directoryPattern, () => {
    test.each(directoryCases)("matches $file as $matches", ({ file, matches }) => {
      const pattern = new RegExp(directoryPattern(owner), "u");

      expect(pattern.test(file)).toBe(matches);
    });
  });

  describe(entryPattern, () => {
    test.each(entryCases)("matches $file as $matches", ({ file, matches }) => {
      const pattern = new RegExp(entryPattern(owner), "u");

      expect(pattern.test(file)).toBe(matches);
    });
  });

  describe(ownedPattern, () => {
    test.each(ownerCases)("assigns $file to the owner as $matches", ({ file, matches }) => {
      const pattern = new RegExp(ownedPattern({ modules, path: owner }), "u");

      expect(pattern.test(file)).toBe(matches);
    });

    test("assigns declared subdirectories to their enclosing owner", () => {
      const pattern = new RegExp(ownedPattern({ modules: [], path: owner }), "u");

      expect(pattern.test(`${owner}/undeclared/nested/main.ts`)).toBe(true);
    });
  });
});
