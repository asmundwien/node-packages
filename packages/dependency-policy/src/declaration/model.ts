import type { AreaOptions, PackageDeclaration } from "./schemas.ts";

export interface AreaScope {
  readonly area: (options: AreaOptions, configure?: (scope: AreaScope) => void) => AreaScope;
}

export interface PackagePolicy extends AreaScope {
  readonly area: (options: AreaOptions, configure?: (scope: AreaScope) => void) => PackagePolicy;
}

export interface RegisteredPackage {
  readonly path: string;
  readonly declaration: PackageDeclaration;
}
