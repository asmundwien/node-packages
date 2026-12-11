import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { cruise } from "dependency-cruiser";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { z } from "zod";

import { compilationOptions } from "./compilation-options.ts";
import { sourceRules } from "./source-rules.ts";

const checkedSources = "^packages/example/src/";

const violationSchema = z.object({ rule: z.object({ name: z.string() }) });
const resultSchema = z.object({ summary: z.object({ violations: z.array(violationSchema) }) });
const fixture = { root: "" };

async function inspectSources(files: readonly (readonly [string, string])[]) {
  await mkdir(path.join(fixture.root, "packages/example/src"), { recursive: true });
  await Promise.all(
    files.map(async ([file, content]) => {
      await writeFile(path.join(fixture.root, "packages/example/src", file), content);
    }),
  );

  const config = { forbidden: sourceRules(checkedSources) };

  const result = await cruise(["packages/example/src"], {
    ...compilationOptions({ checkedSources, root: fixture.root }),
    ruleSet: config,
    validate: true,
  });

  return resultSchema.parse(result.output).summary.violations.map((violation) => violation.rule.name);
}

describe(sourceRules, () => {
  beforeEach(async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-sources-"));

    fixture.root = await realpath(directory);
  });

  afterEach(async () => {
    await rm(fixture.root, { force: true, recursive: true });
  });

  describe.each(["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"])(
    "test imports with .%s targets",
    (extension) => {
      test.each([
        { from: "main.ts", violations: ["no-production-test-imports"] },
        { from: "other.test.ts", violations: [] },
      ])("checks dependencies from $from", async ({ from, violations }) => {
        const names = await inspectSources([
          [from, `import "./value.test.${extension}";`],
          [`value.test.${extension}`, "export {};"],
        ]);

        expect(names).toStrictEqual(violations);
      });
    },
  );

  test("rejects a file cycle with type-only edges", async () => {
    const names = await inspectSources([
      ["a.ts", 'import type { B } from "./b.ts"; export interface A { readonly b: B; }'],
      ["b.ts", 'import type { A } from "./a.ts"; export interface B { readonly a: A; }'],
    ]);

    expect(names).toContain("no-file-cycles");
  });

  test("permits an acyclic source graph", async () => {
    const names = await inspectSources([
      ["main.ts", 'import "./value.ts";'],
      ["value.ts", "export {};"],
    ]);

    expect(names).toStrictEqual([]);
  });
});
