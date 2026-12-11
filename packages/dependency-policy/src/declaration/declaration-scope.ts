import { assertDisjoint, directoryPath } from "./paths.ts";
import { areaOptionsSchema } from "./schemas.ts";

import type { AreaScope } from "./model.ts";
import type { AreaDeclaration, AreaOptions } from "./schemas.ts";

function copyArea(area: AreaDeclaration): AreaDeclaration {
  return { ...area, areas: area.areas.map((child) => copyArea(child)) };
}

export class DeclarationScope implements AreaScope {
  readonly #areas: AreaDeclaration[] = [];

  public area(options: AreaOptions, configure?: (scope: AreaScope) => void): this {
    const parsedOptions = areaOptionsSchema.parse(options);
    const path = directoryPath(parsedOptions.path);

    assertDisjoint(
      this.#areas.map((area) => area.path),
      path,
    );

    const scope = new DeclarationScope();

    configure?.(scope);
    this.#areas.push({ areas: scope.snapshot(), path, visibility: parsedOptions.visibility });

    return this;
  }

  public snapshot(): readonly AreaDeclaration[] {
    return this.#areas.map((area) => copyArea(area));
  }
}
