import { describe, expect, test } from "vitest";

import { DeclarationScope } from "./declaration-scope.ts";
import { VISIBILITY } from "./domain.ts";

import type { AreaScope } from "./model.ts";
import type { AreaDeclaration } from "./schemas.ts";

function missingConfig(): never {
  throw new Error("configuration callback did not run");
}

function changeSnapshotPaths(snapshot: readonly AreaDeclaration[]): void {
  for (const area of snapshot) {
    Object.assign(area, { path: "changed" });

    for (const child of area.areas) {
      Object.assign(child, { path: "changed-child" });

      for (const grandchild of child.areas) {
        Object.assign(grandchild, { path: "changed-leaf" });
      }
    }
  }
}

const OVERLAPPING_SIBLING_CASES = ["src/api", "src//api/", "src\\api", "src", "src/api/nested"] as const;

const CHAIN_EXPECTED = [
  { areas: [], path: "src/api", visibility: "public" },
  { areas: [], path: "src/internal", visibility: "private" },
] satisfies readonly AreaDeclaration[];

const OWNERSHIP_EXPECTED = [
  {
    areas: [{ areas: [], path: "shared", visibility: "private" }],
    path: "shared",
    visibility: "public",
  },
  {
    areas: [{ areas: [], path: "shared", visibility: "public" }],
    path: "other",
    visibility: "private",
  },
] satisfies readonly AreaDeclaration[];

const CAPTURED_EXPECTED = [
  {
    areas: [{ areas: [], path: "initial", visibility: "private" }],
    path: "src",
    visibility: "public",
  },
] satisfies readonly AreaDeclaration[];

const MUTATED_EXPECTED = [
  {
    areas: [
      {
        areas: [{ areas: [], path: "changed-leaf", visibility: "public" }],
        path: "changed-child",
        visibility: "private",
      },
    ],
    path: "changed",
    visibility: "public",
  },
] satisfies readonly AreaDeclaration[];

function failedConfig(scope: AreaScope): void {
  scope.area({ path: "discarded", visibility: VISIBILITY.PUBLIC });
  throw new Error("configuration failed");
}

function overlappingConfig(scope: AreaScope): void {
  scope.area({ path: "internal", visibility: VISIBILITY.PRIVATE });
  scope.area({ path: "internal/details", visibility: VISIBILITY.PUBLIC });
}

const FAILED_CONFIG_CASES = [
  { configure: failedConfig, error: "configuration failed" },
  { configure: overlappingConfig, error: "Duplicate or overlapping directories" },
] as const;

function chainedAreas(): {
  readonly scope: DeclarationScope;
  readonly returned: DeclarationScope;
  readonly snapshot: readonly AreaDeclaration[];
} {
  const scope = new DeclarationScope();

  const returned = scope
    .area({ path: "src\\api/", visibility: VISIBILITY.PUBLIC })
    .area({ path: "src/internal", visibility: VISIBILITY.PRIVATE });

  return { returned, scope, snapshot: scope.snapshot() };
}

function independentOwnership(): readonly AreaDeclaration[] {
  const scope = new DeclarationScope();

  scope
    .area({ path: "shared", visibility: VISIBILITY.PUBLIC }, (child) => {
      child.area({ path: "shared", visibility: VISIBILITY.PRIVATE });
    })
    .area({ path: "other", visibility: VISIBILITY.PRIVATE }, (child) => {
      child.area({ path: "shared", visibility: VISIBILITY.PUBLIC });
    });

  return scope.snapshot();
}

function capturedScope(): readonly AreaDeclaration[] {
  const options = { path: "src", visibility: VISIBILITY.PUBLIC };
  const scope = new DeclarationScope();

  let extend: () => void = missingConfig;

  scope.area(options, (child) => {
    child.area({ path: "initial", visibility: VISIBILITY.PRIVATE });
    extend = (): void => {
      child.area({ path: "late", visibility: VISIBILITY.PUBLIC });
    };
  });
  options.path = "changed";
  extend();

  return scope.snapshot();
}

function isolatedSnapshots(): {
  readonly original: readonly AreaDeclaration[];
  readonly current: readonly AreaDeclaration[];
  readonly mutated: readonly AreaDeclaration[];
} {
  const scope = new DeclarationScope();

  scope.area({ path: "src", visibility: VISIBILITY.PUBLIC }, (child) => {
    child.area({ path: "internal", visibility: VISIBILITY.PRIVATE }, (grandchild) => {
      grandchild.area({ path: "leaf", visibility: VISIBILITY.PUBLIC });
    });
  });

  const snapshot = scope.snapshot();
  const original = structuredClone(snapshot);

  changeSnapshotPaths(snapshot);

  return { current: scope.snapshot(), mutated: snapshot, original };
}

function overlappingScope(): DeclarationScope {
  const scope = new DeclarationScope();

  scope.area({ path: "src/api", visibility: VISIBILITY.PUBLIC });

  return scope;
}

describe(DeclarationScope, () => {
  test("chains declarations in insertion order with normalized paths", () => {
    const result = chainedAreas();

    expect(result.returned).toBe(result.scope);
    expect(result.snapshot).toStrictEqual(CHAIN_EXPECTED);
  });

  test("checks ownership among siblings rather than across independent scopes", () => {
    expect(independentOwnership()).toStrictEqual(OWNERSHIP_EXPECTED);
  });

  test.each(OVERLAPPING_SIBLING_CASES)("rejects overlapping sibling %j", (path) => {
    const scope = overlappingScope();

    expect(() => {
      scope.area({ path, visibility: VISIBILITY.PRIVATE });
    }).toThrow("Duplicate or overlapping directories");
    expect(scope.snapshot()).toStrictEqual([{ areas: [], path: "src/api", visibility: "public" }]);
  });

  test.each(FAILED_CONFIG_CASES)("rolls back failed callback $error", ({ configure, error }) => {
    const scope = new DeclarationScope();

    expect(() => {
      scope.area({ path: "src", visibility: VISIBILITY.PUBLIC }, configure);
    }).toThrow(error);
    expect(scope.snapshot()).toStrictEqual([]);

    scope.area({ path: "src", visibility: VISIBILITY.PRIVATE });

    expect(scope.snapshot()).toStrictEqual([{ areas: [], path: "src", visibility: "private" }]);
  });

  test("copies options and isolates the captured callback scope", () => {
    expect(capturedScope()).toStrictEqual(CAPTURED_EXPECTED);
  });

  test("returns deeply isolated snapshots", () => {
    const result = isolatedSnapshots();

    expect(result.current).toStrictEqual(result.original);
    expect(result.mutated).toStrictEqual(MUTATED_EXPECTED);
  });
});
