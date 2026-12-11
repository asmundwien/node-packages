import { describe, expect, test } from "vitest";

import { declarationKey, VISIBILITY } from "./domain.ts";
import { packagePolicy } from "./package-policy.ts";
import { declarationModuleSchema } from "./schemas.ts";

import type { PackagePolicy } from "./model.ts";
import type { PackageDeclaration } from "./schemas.ts";

const FLUENT_EXPECTED = {
  areas: [
    {
      areas: [
        {
          areas: [{ areas: [], path: "details", visibility: "public" }],
          path: "shared",
          visibility: "private",
        },
        { areas: [], path: "api", visibility: "public" },
      ],
      path: "src/public",
      visibility: "public",
    },
    {
      areas: [{ areas: [], path: "shared", visibility: "public" }],
      path: "src/private",
      visibility: "private",
    },
  ],
} satisfies PackageDeclaration;

const FIRST_EXPECTED = {
  areas: [
    { areas: [], path: "src", visibility: "public" },
    { areas: [], path: "tools", visibility: "private" },
  ],
} satisfies PackageDeclaration;

const SECOND_EXPECTED = {
  areas: [{ areas: [], path: "src", visibility: "private" }],
} satisfies PackageDeclaration;

const BEFORE_EXPECTED = {
  areas: [
    {
      areas: [{ areas: [], path: "internal", visibility: "private" }],
      path: "src",
      visibility: "public",
    },
  ],
} satisfies PackageDeclaration;

const AFTER_EXPECTED = {
  areas: [
    {
      areas: [{ areas: [], path: "internal", visibility: "private" }],
      path: "src",
      visibility: "public",
    },
    { areas: [], path: "tools", visibility: "private" },
  ],
} satisfies PackageDeclaration;

function fluentOwnership(): {
  readonly policy: PackagePolicy;
  readonly chained: PackagePolicy;
  readonly declaration: PackageDeclaration;
} {
  const policy = packagePolicy();

  const chained = policy
    .area({ path: "src\\public/", visibility: VISIBILITY.PUBLIC }, (scope) => {
      scope
        .area({ path: "shared", visibility: VISIBILITY.PRIVATE }, (child) => {
          child.area({ path: "details", visibility: VISIBILITY.PUBLIC });
        })
        .area({ path: "api", visibility: VISIBILITY.PUBLIC });
    })
    .area({ path: "src/private", visibility: VISIBILITY.PRIVATE }, (scope) => {
      scope.area({ path: "shared", visibility: VISIBILITY.PUBLIC });
    });

  const module = declarationModuleSchema.parse({ default: chained });

  return { chained, declaration: module.default[declarationKey], policy };
}

function independentBuilders(): { readonly first: PackageDeclaration; readonly second: PackageDeclaration } {
  const first = packagePolicy().area({ path: "src", visibility: VISIBILITY.PUBLIC });
  const second = packagePolicy().area({ path: "src", visibility: VISIBILITY.PRIVATE });

  first.area({ path: "tools", visibility: VISIBILITY.PRIVATE });

  return {
    first: declarationModuleSchema.parse({ default: first }).default[declarationKey],
    second: declarationModuleSchema.parse({ default: second }).default[declarationKey],
  };
}

function freshSnapshots(): { readonly before: PackageDeclaration; readonly after: PackageDeclaration } {
  const policy = packagePolicy().area({ path: "src", visibility: VISIBILITY.PUBLIC }, (scope) => {
    scope.area({ path: "internal", visibility: VISIBILITY.PRIVATE });
  });

  const before = declarationModuleSchema.parse({ default: policy }).default[declarationKey];

  policy.area({ path: "tools", visibility: VISIBILITY.PRIVATE });

  const after = declarationModuleSchema.parse({ default: policy }).default[declarationKey];

  return { after, before };
}

describe(packagePolicy, () => {
  test("exposes an empty declaration to consumers", () => {
    const module = declarationModuleSchema.parse({ default: packagePolicy() });

    expect(module.default[declarationKey]).toStrictEqual({ areas: [] });
  });

  test("chains areas and preserves nested ownership and visibility", () => {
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
