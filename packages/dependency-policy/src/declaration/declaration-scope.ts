import { z } from "zod";

import { VISIBILITY } from "./domain.ts";
import { assertDisjoint, directoryPath } from "./paths.ts";
import { snapshotDeclaration } from "./snapshot-declaration.ts";

import type { Visibility } from "./domain.ts";
import type { ModuleScope } from "./model.ts";
import type { ModuleDeclaration, PackageDeclaration } from "./schemas.ts";

type Configure = (scope: Readonly<ModuleScope>) => void;

const namesSchema = z.union([z.string().transform((name) => [name]), z.array(z.string())]);

interface DeclarationOptions {
  readonly names: string | readonly string[];
  readonly visibility: Visibility;
  readonly filesOrConfigure: readonly string[] | Configure | undefined;
  readonly configure: Configure | undefined;
}

const configureSchema = z.function({ input: z.tuple([z.unknown()]), output: z.unknown() });

const configSchema = z.union([
  z.array(z.string()).transform((files) => ({ configure: undefined, files })),
  configureSchema.transform((configure) => ({ configure, files: [] })),
  z.undefined().transform(() => ({ configure: undefined, files: [] })),
]);

export class DeclarationScope implements ModuleScope {
  readonly #modules: ModuleDeclaration[] = [];
  readonly #files: string[] = [];

  static #configuredModule(path: string, options: DeclarationOptions): ModuleDeclaration {
    const scope = new DeclarationScope();
    const parsed = configSchema.parse(options.filesOrConfigure);
    const configure = parsed.configure ?? options.configure;
    scope.files(...parsed.files);
    configure?.(scope);

    return { ...scope.snapshot(), path, visibility: options.visibility };
  }

  public files(...paths: readonly string[]): this {
    const files = paths.map((file) => directoryPath(file));
    const unique = new Set([...this.#files, ...files]);

    if (unique.size !== this.#files.length + files.length) throw new TypeError("Duplicate required file declaration");
    this.#files.push(...files);

    return this;
  }

  public module(names: string | readonly string[], configure?: Configure): this;
  public module(names: string | readonly string[], files: readonly string[], configure?: Configure): this;
  public module(
    names: string | readonly string[],
    filesOrConfigure?: readonly string[] | Configure,
    configure?: Configure,
  ): this {
    return this.#declare({ configure, filesOrConfigure, names, visibility: VISIBILITY.PRIVATE });
  }

  public publicModule(names: string | readonly string[], configure?: Configure): this;
  public publicModule(names: string | readonly string[], files: readonly string[], configure?: Configure): this;
  public publicModule(
    names: string | readonly string[],
    filesOrConfigure?: readonly string[] | Configure,
    configure?: Configure,
  ): this {
    return this.#declare({ configure, filesOrConfigure, names, visibility: VISIBILITY.PUBLIC });
  }

  public snapshot(): PackageDeclaration {
    return snapshotDeclaration({ files: this.#files, modules: this.#modules });
  }

  #declare(options: DeclarationOptions): this {
    const paths = namesSchema.parse(options.names).map((name) => directoryPath(name));
    const existing = this.#modules.map((module) => module.path);

    for (const path of paths) {
      assertDisjoint(existing, path);
      existing.push(path);
    }

    this.#modules.push(...paths.map((path) => DeclarationScope.#configuredModule(path, options)));

    return this;
  }
}
