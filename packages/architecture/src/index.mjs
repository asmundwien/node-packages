import { compileArchitecture } from "./dependency-cruiser/index.mjs";

/**
@typedef {import('./dependency-cruiser/index.mjs').ModuleDeclaration} ModuleDeclaration
@typedef {Omit<ModuleDeclaration, 'children'> & { children: ModuleDeclaration[] }} MutableModuleDeclaration
@typedef {(scope: ModuleScope) => void} ConfigureModule
*/

class ModuleScope {
  /**
  @type {MutableModuleDeclaration}
  */
  #declaration;

  /**
  @param {MutableModuleDeclaration} declaration
  */
  constructor(declaration) {
    this.#declaration = declaration;
  }

  /**
  @param {string} name
  @param {ModuleDeclaration['visibility']} visibility
  @param {ConfigureModule | undefined} configure
  */
  #addModule(name, visibility, configure) {
    if (name === "" || name === "." || name === ".." || /[\/\\]/v.test(name) || name.includes("\0")) {
      throw new Error(`Module names must be literal directory segments: ${JSON.stringify(name)}`);
    }

    const path = `${this.#declaration.path}/${name}`;

    if (this.#declaration.children.some((child) => child.path === path)) {
      throw new Error(`Module already declared: ${path}`);
    }

    /**
    @type {MutableModuleDeclaration}
    */
    const child = { children: [], path, visibility };
    configure?.(new ModuleScope(child));
    this.#declaration.children.push(child);
  }

  /**
  Declares a child whose index can be imported by any source module.
  @param {string} name Literal child directory name, relative to this module.
  @param {ConfigureModule} [configure] Synchronously declares the child's structure.
  @returns {this}
  */
  module(name, configure) {
    this.#addModule(name, "public", configure);

    return this;
  }

  /**
  Declares a child whose index can be imported only by its direct owning parent. Siblings and other descendants of that parent cannot import the child.
  @param {string} name Literal child directory name, relative to this module.
  @param {ConfigureModule} [configure] Synchronously declares the child's structure.
  @returns {this}
  */
  privateModule(name, configure) {
    this.#addModule(name, "private", configure);

    return this;
  }
}

/**
Creates an architecture rooted at src. Each file belongs to its deepest declared module; undeclared directories remain part of their enclosing module. Imports within an owner are unrestricted. Imports into another module must use its index with a JavaScript or TypeScript extension. Private entries accept only their direct parent's files. Non-test source cannot import .test files.

Chained declarations are siblings; callbacks declare children. Each call creates independent builder state. build() returns a configuration snapshot without I/O.

@returns {ModuleScope & { build: () => import('dependency-cruiser').IConfiguration }}
*/
export function architecture() {
  /**
  @type {MutableModuleDeclaration}
  */
  const root = { children: [], path: "src", visibility: "public" };

  return Object.assign(new ModuleScope(root), {
    build() {
      return compileArchitecture(root);
    },
  });
}
