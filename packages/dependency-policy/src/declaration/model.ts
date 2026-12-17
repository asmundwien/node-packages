import type { PackageDeclaration } from "./schemas.ts";

interface ModuleMethod<Scope> {
  (names: string | readonly string[], configure?: (scope: Readonly<ModuleScope>) => void): Scope;
  (
    names: string | readonly string[],
    files: readonly string[],
    configure?: (scope: Readonly<ModuleScope>) => void,
  ): Scope;
}

export interface ModuleScope {
  readonly module: ModuleMethod<this>;
  readonly publicModule: ModuleMethod<this>;
  readonly files: (...paths: readonly string[]) => this;
}

export type PackagePolicy = ModuleScope;

export interface RegisteredPackage {
  readonly path: string;
  readonly declaration: PackageDeclaration;
}
