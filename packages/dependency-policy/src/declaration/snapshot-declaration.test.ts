import { describe, expect, test } from "vitest";

import { snapshotDeclaration } from "./snapshot-declaration.ts";

const VISIBILITY = { PRIVATE: "private", PUBLIC: "public" } as const;

type PackageDeclaration = Parameters<typeof snapshotDeclaration>[0];

function nestedDeclaration(): PackageDeclaration {
  return {
    files: [],
    modules: [
      {
        files: [],
        modules: [
          {
            files: [],
            modules: [{ files: [], modules: [], path: "leaf", visibility: VISIBILITY.PUBLIC }],
            path: "internal",
            visibility: VISIBILITY.PRIVATE,
          },
        ],
        path: "src",
        visibility: VISIBILITY.PUBLIC,
      },
    ],
  };
}

function changeNestedPaths(declaration: PackageDeclaration): void {
  for (const module of declaration.modules) {
    for (const child of module.modules) {
      Object.assign(child, { path: "changed-child" });

      for (const leaf of child.modules) {
        Object.assign(leaf, { path: "changed-leaf" });
      }
    }
  }
}

const OVERLAPPING_ROOTS_CASES = [
  ["src", "src"],
  ["src//api/", "src\\api"],
  ["src", "src/api"],
  ["src/api", "src"],
] as const;

const OVERLAPPING_CHILDREN_CASES = [
  ["nested", "nested"],
  ["nested//api/", "nested\\api"],
  ["nested", "nested/api"],
  ["nested/api", "nested"],
] as const;

const INVALID_NESTED_PATH_CASES = ["", "../outside", "src/*", "src/ nested"] as const;

const NORMAL_INPUT = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        {
          files: [],
          modules: [{ files: [], modules: [], path: "leaf\\details/", visibility: VISIBILITY.PUBLIC }],
          path: "nested//private/",
          visibility: VISIBILITY.PRIVATE,
        },
      ],
      path: "src\\public/",
      visibility: VISIBILITY.PUBLIC,
    },
    {
      files: [],
      modules: [{ files: [], modules: [], path: "nested//private/", visibility: VISIBILITY.PUBLIC }],
      path: "src//private/",
      visibility: VISIBILITY.PRIVATE,
    },
  ],
} satisfies PackageDeclaration;

const NORMAL_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        {
          files: [],
          modules: [{ files: [], modules: [], path: "leaf/details", visibility: "public" }],
          path: "nested/private",
          visibility: "private",
        },
      ],
      path: "src/public",
      visibility: "public",
    },
    {
      files: [],
      modules: [{ files: [], modules: [], path: "nested/private", visibility: "public" }],
      path: "src/private",
      visibility: "private",
    },
  ],
} satisfies PackageDeclaration;

const INPUT_SNAPSHOT_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [{ files: [], modules: [], path: "leaf", visibility: "public" }],
      path: "src",
      visibility: "private",
    },
  ],
} satisfies PackageDeclaration;

const INPUT_MUTATED_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        { files: [], modules: [], path: "changed-leaf", visibility: "public" },
        { files: [], modules: [], path: "late-child", visibility: "private" },
      ],
      path: "changed-parent",
      visibility: "private",
    },
    { files: [], modules: [], path: "late-root", visibility: "public" },
  ],
} satisfies PackageDeclaration;

const OUTPUT_EXPECTED = {
  files: [],
  modules: [{ files: [], modules: [], path: "changed-root", visibility: "public" }],
} satisfies PackageDeclaration;

const INDEPENDENT_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        {
          files: [],
          modules: [{ files: [], modules: [], path: "changed-leaf", visibility: "public" }],
          path: "changed-child",
          visibility: "private",
        },
      ],
      path: "src",
      visibility: "public",
    },
  ],
} satisfies PackageDeclaration;

const NORMALIZATION_CASES = [
  { declaration: { files: [], modules: [] }, expected: { files: [], modules: [] } },
  { declaration: NORMAL_INPUT, expected: NORMAL_EXPECTED },
] satisfies readonly { readonly declaration: PackageDeclaration; readonly expected: PackageDeclaration }[];

function overlappingRoots(first: string, second: string): PackageDeclaration {
  return {
    files: [],
    modules: [
      { files: [], modules: [], path: first, visibility: VISIBILITY.PUBLIC },
      { files: [], modules: [], path: second, visibility: VISIBILITY.PRIVATE },
    ],
  };
}

function overlappingChildren(first: string, second: string): PackageDeclaration {
  return {
    files: [],
    modules: [
      {
        files: [],
        modules: [
          {
            files: [],
            modules: [
              { files: [], modules: [], path: first, visibility: VISIBILITY.PUBLIC },
              { files: [], modules: [], path: second, visibility: VISIBILITY.PRIVATE },
            ],
            path: "child",
            visibility: VISIBILITY.PRIVATE,
          },
        ],
        path: "src",
        visibility: VISIBILITY.PUBLIC,
      },
    ],
  };
}

function invalidNestedPath(path: string): PackageDeclaration {
  return {
    files: [],
    modules: [
      {
        files: [],
        modules: [{ files: [], modules: [], path, visibility: VISIBILITY.PRIVATE }],
        path: "src",
        visibility: VISIBILITY.PUBLIC,
      },
    ],
  };
}

function absoluteRootPath(): PackageDeclaration {
  return {
    files: [],
    modules: [{ files: [], modules: [], path: "/src", visibility: VISIBILITY.PUBLIC }],
  };
}

function inputIsolation(): { readonly declaration: PackageDeclaration; readonly snapshot: PackageDeclaration } {
  type ModuleDeclaration = PackageDeclaration["modules"][number];

  const leaf = { files: [], modules: [], path: "leaf", visibility: VISIBILITY.PUBLIC };
  const parent = { files: [], modules: Array.of<ModuleDeclaration>(leaf), path: "src", visibility: VISIBILITY.PRIVATE };
  const declaration = { files: [], modules: Array.of<ModuleDeclaration>(parent) };
  const snapshot = snapshotDeclaration(declaration);

  leaf.path = "changed-leaf";
  parent.path = "changed-parent";
  parent.modules.push({ files: [], modules: [], path: "late-child", visibility: VISIBILITY.PRIVATE });
  declaration.modules.push({ files: [], modules: [], path: "late-root", visibility: VISIBILITY.PUBLIC });

  return { declaration, snapshot };
}

function outputIsolation(): {
  readonly original: PackageDeclaration;
  readonly declaration: PackageDeclaration;
  readonly snapshot: PackageDeclaration;
  readonly independent: PackageDeclaration;
} {
  const declaration = nestedDeclaration();
  const original = structuredClone(declaration);
  const snapshot = snapshotDeclaration(declaration);
  const independent = snapshotDeclaration(declaration);

  for (const module of snapshot.modules) {
    Object.assign(module, { files: [], modules: [], path: "changed-root" });
  }

  changeNestedPaths(independent);

  return { declaration, independent, original, snapshot };
}

describe(snapshotDeclaration, () => {
  test.each(NORMALIZATION_CASES)("normalizes paths and preserves input %#", ({ declaration, expected }) => {
    const original = structuredClone(declaration);
    const snapshot = snapshotDeclaration(declaration);

    expect(snapshot).toStrictEqual(expected);
    expect(snapshot).not.toBe(declaration);
    expect(declaration).toStrictEqual(original);
  });

  test.each(OVERLAPPING_ROOTS_CASES)("rejects root overlaps %j and %j", (first, second) => {
    expect(() => snapshotDeclaration(overlappingRoots(first, second))).toThrow("Duplicate or overlapping directories");
  });

  test.each(OVERLAPPING_CHILDREN_CASES)("rejects nested overlaps %j and %j", (first, second) => {
    expect(() => snapshotDeclaration(overlappingChildren(first, second))).toThrow(
      "Duplicate or overlapping directories",
    );
  });

  test.each(INVALID_NESTED_PATH_CASES)("rejects invalid nested directory %j", (path) => {
    expect(() => snapshotDeclaration(invalidNestedPath(path))).toThrow("Invalid literal relative directory");
  });

  test("rejects absolute root directories", () => {
    expect(() => snapshotDeclaration(absoluteRootPath())).toThrow("Expected a literal relative directory");
  });

  test("isolates the snapshot from input object and array mutations", () => {
    const result = inputIsolation();

    expect(result.snapshot).toStrictEqual(INPUT_SNAPSHOT_EXPECTED);
    expect(result.declaration).toStrictEqual(INPUT_MUTATED_EXPECTED);
  });

  test("isolates input and other snapshots from returned snapshot mutations", () => {
    const result = outputIsolation();

    expect(result.snapshot).toStrictEqual(OUTPUT_EXPECTED);
    expect(result.independent).toStrictEqual(INDEPENDENT_EXPECTED);
    expect(result.declaration).toStrictEqual(result.original);
  });
});
