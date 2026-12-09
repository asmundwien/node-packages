import { compileArchitecture } from "./dependency-cruiser/index.ts";

import type { ModuleDeclaration } from "./dependency-cruiser/index.ts";
import type { IConfiguration } from "dependency-cruiser";

type MutableModuleDeclaration = Omit<ModuleDeclaration, "children"> & { children: ModuleDeclaration[] };

type ConfigureModule = (scope: ModuleScope) => void;

class ModuleScope {
  readonly #declaration: MutableModuleDeclaration;

  public constructor(declaration: MutableModuleDeclaration) {
    this.#declaration = declaration;
  }

  /**
   * Declares a child whose index can be imported by any source module.
   * @param name Literal child directory name, relative to this module.
   * @param configure Synchronously declares the child's structure.
   * @returns This scope for sibling declarations.
   */
  public publicModule(name: string, configure?: ConfigureModule): this {
    this.#addModule(name, "public", configure);

    return this;
  }

  /**
   * Declares a child whose index can be imported only by its direct owning parent. Siblings and other descendants of that parent cannot import the child.
   * @param name Literal child directory name, relative to this module.
   * @param configure Synchronously declares the child's structure.
   * @returns This scope for sibling declarations.
   */
  public privateModule(name: string, configure?: ConfigureModule): this {
    this.#addModule(name, "private", configure);

    return this;
  }

  /**
   * Declares private sibling leaves with the same visibility as privateModule.
   * @param names Literal child directory names, relative to this module.
   * @returns This scope for sibling declarations.
   */
  public privateModules(...names: string[]): this {
    for (const name of names) {
      this.privateModule(name);
    }

    return this;
  }

  #addModule(name: string, visibility: ModuleDeclaration["visibility"], configure: ConfigureModule | undefined): void {
    if (name === "" || name === "." || name === ".." || /[\/\\]/v.test(name) || name.includes("\0")) {
      throw new Error(`Module names must be literal directory segments: ${JSON.stringify(name)}`);
    }

    const path = `${this.#declaration.path}/${name}`;

    if (this.#declaration.children.some((child) => child.path === path)) {
      throw new Error(`Module already declared: ${path}`);
    }

    const child: MutableModuleDeclaration = { children: [], path, visibility };
    configure?.(new ModuleScope(child));
    this.#declaration.children.push(child);
  }
}

/**
 * Creates an architecture rooted at src. Each file belongs to its deepest declared module; undeclared directories remain part of their enclosing module. Imports within an owner are unrestricted. Imports into another module must use its index with a JavaScript or TypeScript extension. Private entries accept only their direct parent's files. Non-test source cannot import .test files.
 *
 * Chained declarations are siblings; callbacks declare children. Each call creates independent builder state. build() returns a configuration snapshot without I/O.
 * @returns The root scope with a configuration snapshot builder.
 */
export function architecture(): ModuleScope & { build: () => IConfiguration } {
  const root: MutableModuleDeclaration = { children: [], path: "src", visibility: "public" };

  return Object.assign(new ModuleScope(root), {
    build() {
      return compileArchitecture(root);
    },
  });
}
