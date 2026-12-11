import { DeclarationScope } from "./declaration-scope.ts";
import { declarationKey } from "./domain.ts";

import type { PackagePolicy } from "./model.ts";
import type { PackageDeclaration } from "./schemas.ts";

class PackageDeclarationBuilder extends DeclarationScope implements PackagePolicy {
  public get [declarationKey](): PackageDeclaration {
    return { areas: this.snapshot() };
  }
}

export function packagePolicy(): PackagePolicy {
  return new PackageDeclarationBuilder();
}
