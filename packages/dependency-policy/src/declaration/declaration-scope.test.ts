import { describe, expect, test } from "vitest";

import { DeclarationScope } from "./declaration-scope.ts";

type ModuleScope = Parameters<DeclarationScope["module"]>[2] extends ((scope: infer Scope) => void) | undefined
  ? Scope
  : never;

type ModuleDeclaration = ReturnType<DeclarationScope["snapshot"]>["modules"][number];

function missingConfig(): never {
  throw new Error("configuration callback did not run");
}

function changeSnapshotPaths(snapshot: readonly ModuleDeclaration[]): void {
  for (const module of snapshot) {
    Object.assign(module, { path: "changed" });

    for (const child of module.modules) {
      Object.assign(child, { path: "changed-child" });

      for (const grandchild of child.modules) {
        Object.assign(grandchild, { path: "changed-leaf" });
      }
    }
  }
}

const OVERLAPPING_SIBLING_CASES = ["src/api", "src//api/", "src\\api", "src", "src/api/nested"] as const;

const CHAIN_EXPECTED = [
  { files: [], modules: [], path: "src/api", visibility: "public" },
  { files: [], modules: [], path: "src/internal", visibility: "private" },
] satisfies readonly ModuleDeclaration[];

const OWNERSHIP_EXPECTED = [
  {
    files: [],
    modules: [{ files: [], modules: [], path: "shared", visibility: "private" }],
    path: "shared",
    visibility: "public",
  },
  {
    files: [],
    modules: [{ files: [], modules: [], path: "shared", visibility: "public" }],
    path: "other",
    visibility: "private",
  },
] satisfies readonly ModuleDeclaration[];

const CAPTURED_EXPECTED = [
  {
    files: [],
    modules: [{ files: [], modules: [], path: "initial", visibility: "private" }],
    path: "src",
    visibility: "public",
  },
] satisfies readonly ModuleDeclaration[];

const MUTATED_EXPECTED = [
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
    path: "changed",
    visibility: "public",
  },
] satisfies readonly ModuleDeclaration[];

function failedConfig(scope: ModuleScope): void {
  scope.publicModule("discarded");
  throw new Error("configuration failed");
}

function overlappingConfig(scope: ModuleScope): void {
  scope.module("internal");
  scope.publicModule("internal/details");
}

const FAILED_CONFIG_CASES = [
  { configure: failedConfig, error: "configuration failed" },
  { configure: overlappingConfig, error: "Duplicate or overlapping directories" },
] as const;

function chainedModules(): {
  readonly scope: DeclarationScope;
  readonly returned: DeclarationScope;
  readonly snapshot: readonly ModuleDeclaration[];
} {
  const scope = new DeclarationScope();

  const returned = scope.publicModule("src\\api/").module("src/internal");

  return { returned, scope, snapshot: scope.snapshot().modules };
}

function independentOwnership(): readonly ModuleDeclaration[] {
  const scope = new DeclarationScope();

  scope
    .publicModule("shared", (child) => {
      child.module("shared");
    })
    .module("other", (child) => {
      child.publicModule("shared");
    });

  return scope.snapshot().modules;
}

function capturedScope(): readonly ModuleDeclaration[] {
  const options = { path: "src", visibility: "public" };
  const scope = new DeclarationScope();

  let extend: () => void = missingConfig;

  scope.publicModule(options.path, (child) => {
    child.module("initial");
    extend = (): void => {
      child.publicModule("late");
    };
  });
  options.path = "changed";
  extend();

  return scope.snapshot().modules;
}

function isolatedSnapshots(): {
  readonly original: readonly ModuleDeclaration[];
  readonly current: readonly ModuleDeclaration[];
  readonly mutated: readonly ModuleDeclaration[];
} {
  const scope = new DeclarationScope();

  scope.publicModule("src", (child) => {
    child.module("internal", (grandchild) => {
      grandchild.publicModule("leaf");
    });
  });

  const snapshot = scope.snapshot().modules;
  const original = structuredClone(snapshot);

  changeSnapshotPaths(snapshot);

  return { current: scope.snapshot().modules, mutated: snapshot, original };
}

function overlappingScope(): DeclarationScope {
  const scope = new DeclarationScope();

  scope.publicModule("src/api");

  return scope;
}

const METHOD = { PRIVATE: "module", PUBLIC: "publicModule" } as const;

type Method = (typeof METHOD)[keyof typeof METHOD];

function arrayContract(method: Method) {
  const scope = new DeclarationScope();
  const captured: ModuleScope[] = [];

  const returned = scope[method](["one", "two"], ["value.ts"], (child) => {
    captured.push(child);
    child.files("other.ts").module("nested");
  });

  captured[0]?.files("late.ts");

  return { returned, scope, snapshot: scope.snapshot() };
}

function reusableFiles(): readonly (readonly string[])[] {
  const files = ["value.ts"];
  const scope = new DeclarationScope();
  scope.module(["one", "two"], files);
  files.push("late.ts");

  return scope.snapshot().modules.map((child) => child.files);
}

const PRIVATE_SOURCE = [{ files: [], modules: [], path: "src", visibility: "private" }];
const PUBLIC_API = [{ files: [], modules: [], path: "src/api", visibility: "public" }];

const INDEPENDENT_FILES = [
  ["value.ts", "other.ts"],
  ["value.ts", "other.ts"],
];

const OWNERSHIP_CASES = [
  { expected: OWNERSHIP_EXPECTED, name: "checks independent sibling ownership", read: independentOwnership },
  { expected: CAPTURED_EXPECTED, name: "isolates captured callback scope", read: capturedScope },
];

const ARRAY_CASES = [
  { method: METHOD.PRIVATE, visibility: ["private", "private"] },
  { method: METHOD.PUBLIC, visibility: ["public", "public"] },
] as const;

describe(DeclarationScope, () => {
  test("chains declarations in insertion order with normalized paths", () => {
    const result = chainedModules();

    expect(result.returned).toBe(result.scope);
    expect(result.snapshot).toStrictEqual(CHAIN_EXPECTED);
  });

  test.each(OWNERSHIP_CASES)("$name", ({ expected, read }) => {
    expect(read()).toStrictEqual(expected);
  });

  test.each(OVERLAPPING_SIBLING_CASES)("rejects overlapping sibling %j", (path) => {
    const scope = overlappingScope();

    expect(() => scope.module(path)).toThrow("Duplicate or overlapping directories");
    expect(scope.snapshot().modules).toStrictEqual(PUBLIC_API);
  });

  test.each(FAILED_CONFIG_CASES)("rolls back failed callback $error", ({ configure, error }) => {
    const scope = new DeclarationScope();

    expect(() => scope.publicModule("src", configure)).toThrow(error);

    scope.module("src");

    expect(scope.snapshot().modules).toStrictEqual(PRIVATE_SOURCE);
  });

  test("returns deeply isolated snapshots", () => {
    const result = isolatedSnapshots();

    expect(result.current).toStrictEqual(result.original);
    expect(result.mutated).toStrictEqual(MUTATED_EXPECTED);
  });

  test.each(ARRAY_CASES)("$method configures independent children", ({ method, visibility }) => {
    const result = arrayContract(method);

    expect(result.returned).toBe(result.scope);
    expect(result.snapshot.modules.map((child) => child.files)).toStrictEqual(INDEPENDENT_FILES);
    expect(result.snapshot.modules.map((child) => child.visibility)).toStrictEqual(visibility);
  });

  test("copies reusable readonly file contracts", () => {
    expect(reusableFiles()).toStrictEqual([["value.ts"], ["value.ts"]]);
  });
});
