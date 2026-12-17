import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, test } from "vitest";

import { assertInventory } from "./assert-inventory.ts";

type Declaration = Parameters<typeof assertInventory>[1];

const fixture = { directory: "" };

async function check(declaration: Declaration, files: readonly (readonly [string, string])[]): Promise<void> {
  for (const [file, content] of files) {
    const target = path.join(fixture.directory, "src", file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
  }

  await assertInventory(fixture.directory, declaration);
}

function moduleDeclaration(files: readonly string[] = []): Declaration {
  return { files: [], modules: [{ files, modules: [], path: "api", visibility: "private" }] };
}

describe(assertInventory, () => {
  beforeEach(async () => {
    fixture.directory = await mkdtemp(path.join(tmpdir(), "dependency-policy-inventory-"));
    await mkdir(path.join(fixture.directory, "src"));
  });

  afterEach(async () => {
    await rm(fixture.directory, { force: true, recursive: true });
  });

  test("requires implicit indexes even for unimported modules", async () => {
    await expect(check(moduleDeclaration(), [])).rejects.toThrow("api/index.ts");
  });

  test("requires explicit unimported files without requiring an index import", async () => {
    await expect(check(moduleDeclaration(["value.ts"]), [["api/index.ts", "export {};"]])).rejects.toThrow(
      "api/value.ts",
    );
  });

  test("accepts declared files and optional test candidates without validating sibling pairing", async () => {
    await expect(
      check(moduleDeclaration(["value.ts"]), [
        ["api/index.ts", "export {};"],
        ["api/value.ts", "export {};"],
        ["api/value.test.mjs", "export {};"],
      ]),
    ).resolves.toBeUndefined();
  });

  test("rejects an unimported extra file", async () => {
    await expect(check({ files: [], modules: [] }, [["extra.ts", "export {};"]])).rejects.toThrow(
      "Undeclared source file",
    );
  });

  test("rejects an unexpected empty directory", async () => {
    await mkdir(path.join(fixture.directory, "src", "empty"));

    await expect(check({ files: [], modules: [] }, [])).rejects.toThrow("Undeclared source directory");
  });
});
