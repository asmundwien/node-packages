import { describe, expect, test } from "vitest";

import { declarationKey, declarationModuleSchema, packagePolicy } from "./index.ts";

import type { PackageDeclaration, PackagePolicy } from "./index.ts";

const FLUENT_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [
        {
          files: [],
          modules: [{ files: [], modules: [], path: "details", visibility: "public" }],
          path: "shared",
          visibility: "private",
        },
        { files: [], modules: [], path: "api", visibility: "public" },
      ],
      path: "src/public",
      visibility: "public",
    },
    {
      files: [],
      modules: [{ files: [], modules: [], path: "shared", visibility: "public" }],
      path: "src/private",
      visibility: "private",
    },
  ],
} satisfies PackageDeclaration;

const FIRST_EXPECTED = {
  files: [],
  modules: [
    { files: [], modules: [], path: "src", visibility: "public" },
    { files: [], modules: [], path: "tools", visibility: "private" },
  ],
} satisfies PackageDeclaration;

const SECOND_EXPECTED = {
  files: [],
  modules: [{ files: [], modules: [], path: "src", visibility: "private" }],
} satisfies PackageDeclaration;

const BEFORE_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [{ files: [], modules: [], path: "internal", visibility: "private" }],
      path: "src",
      visibility: "public",
    },
  ],
} satisfies PackageDeclaration;

const AFTER_EXPECTED = {
  files: [],
  modules: [
    {
      files: [],
      modules: [{ files: [], modules: [], path: "internal", visibility: "private" }],
      path: "src",
      visibility: "public",
    },
    { files: [], modules: [], path: "tools", visibility: "private" },
  ],
} satisfies PackageDeclaration;

function fluentOwnership(): {
  readonly policy: PackagePolicy;
  readonly chained: PackagePolicy;
  readonly declaration: PackageDeclaration;
} {
  const policy = packagePolicy();

  const chained = policy
    .publicModule("src\\public/", (scope) => {
      scope
        .module("shared", (child) => {
          child.publicModule("details");
        })
        .publicModule("api");
    })
    .module("src/private", (scope) => {
      scope.publicModule("shared");
    });

  const module = declarationModuleSchema.parse({ default: chained });

  return { chained, declaration: module.default[declarationKey], policy };
}

function independentBuilders(): { readonly first: PackageDeclaration; readonly second: PackageDeclaration } {
  const first = packagePolicy().publicModule("src");
  const second = packagePolicy().module("src");

  first.module("tools");

  return {
    first: declarationModuleSchema.parse({ default: first }).default[declarationKey],
    second: declarationModuleSchema.parse({ default: second }).default[declarationKey],
  };
}

function freshSnapshots(): { readonly before: PackageDeclaration; readonly after: PackageDeclaration } {
  const policy = packagePolicy().publicModule("src", (scope) => {
    scope.module("internal");
  });

  const before = declarationModuleSchema.parse({ default: policy }).default[declarationKey];

  policy.module("tools");

  const after = declarationModuleSchema.parse({ default: policy }).default[declarationKey];

  return { after, before };
}

describe(packagePolicy, () => {
  test("exposes an empty declaration to consumers", () => {
    const module = declarationModuleSchema.parse({ default: packagePolicy() });

    expect(module.default[declarationKey]).toStrictEqual({ files: [], modules: [] });
  });

  test("chains modules and preserves nested ownership and visibility", () => {
    const result = fluentOwnership();

    expect(result.chained).toBe(result.policy);
    expect(result.declaration).toStrictEqual(FLUENT_EXPECTED);
  });

  test("keeps declarations independent between package builders", () => {
    const result = independentBuilders();

    expect(result.first).toStrictEqual(FIRST_EXPECTED);
    expect(result.second).toStrictEqual(SECOND_EXPECTED);
  });

  test("returns current declarations without changing earlier consumer snapshots", () => {
    const result = freshSnapshots();

    expect(result.before).toStrictEqual(BEFORE_EXPECTED);
    expect(result.after).toStrictEqual(AFTER_EXPECTED);
  });
});
