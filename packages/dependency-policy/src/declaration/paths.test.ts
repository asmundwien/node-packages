import { describe, expect, test } from "vitest";

import { DeclarationScope } from "./declaration-scope.ts";
import { VISIBILITY } from "./domain.ts";
import { assertDisjoint, directoryPath } from "./paths.ts";

const CANONICAL_DIRECTORY_CASES = [
  ["src", "src"],
  ["src///nested//", "src/nested"],
  ["src\\nested\\", "src/nested"],
  ["src\\nested//leaf/", "src/nested/leaf"],
  [".hidden/my directory/årea", ".hidden/my directory/årea"],
  ["src-v2/module_name/file.ts", "src-v2/module_name/file.ts"],
] as const;

const ABSOLUTE_DIRECTORY_CASES = ["/src", "\\src", "//server/share", "\\\\server\\share"] as const;

const INVALID_DIRECTORY_CASES = [
  "",
  ".",
  "..",
  "./src",
  "src/./nested",
  "src/../nested",
  " src",
  "src ",
  "src/ nested",
  "src/nested ",
  "src/\tname",
  "src/line\nname",
  "src/\0name",
  "src/\u{7F}name",
  "src/*",
  "src/?",
  "src/[name]",
  "src/{name}",
  "src/name:part",
  "C:\\src",
] as const;

const OVERLAPPING_DIRECTORIES_CASES = [
  { candidate: "src", paths: ["src"] },
  { candidate: "src/nested", paths: ["src"] },
  { candidate: "src", paths: ["src/nested"] },
  { candidate: "src/nested/leaf", paths: ["other", "src"] },
  { candidate: "src", paths: ["other", "src/nested/leaf"] },
] as const;

const DISJOINT_DIRECTORIES_CASES = [
  { candidate: "src", paths: [] },
  { candidate: "src-extra", paths: ["src"] },
  { candidate: "src", paths: ["src-extra"] },
  { candidate: "src2/nested", paths: ["src"] },
  { candidate: "src/second", paths: ["src/first"] },
  { candidate: "src/shared-two/leaf", paths: ["src/shared/leaf"] },
  { candidate: "Src", paths: ["src"] },
] as const;

function disjointPaths(paths: readonly string[], candidate: string): readonly string[] {
  const scope = new DeclarationScope();

  for (const path of paths) {
    scope.area({ path, visibility: VISIBILITY.PUBLIC });
  }

  scope.area({ path: candidate, visibility: VISIBILITY.PUBLIC });

  return scope.snapshot().map((area) => area.path);
}

describe(directoryPath, () => {
  test.each(CANONICAL_DIRECTORY_CASES)("canonicalizes literal directory %j to %j", (input, expected) => {
    expect(directoryPath(input)).toBe(expected);
  });

  test.each(ABSOLUTE_DIRECTORY_CASES)("rejects absolute directory %j", (input) => {
    expect(() => directoryPath(input)).toThrow("Expected a literal relative directory");
  });

  test.each(INVALID_DIRECTORY_CASES)("rejects invalid literal directory %j", (input) => {
    expect(() => directoryPath(input)).toThrow("Invalid literal relative directory");
  });

  test.each(OVERLAPPING_DIRECTORIES_CASES)("rejects overlapping candidate $candidate", ({ candidate, paths }) => {
    expect(() => {
      assertDisjoint(paths, candidate);
    }).toThrow("Duplicate or overlapping directories");
  });

  test.each(DISJOINT_DIRECTORIES_CASES)("accepts disjoint candidate $candidate", ({ candidate, paths }) => {
    expect(disjointPaths(paths, candidate)).toStrictEqual([...paths, candidate]);
  });
});
