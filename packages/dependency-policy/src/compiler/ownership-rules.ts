import { VISIBILITY } from "../declaration/index.ts";

import { alternatives, directoryPattern, entryPattern, ownedPattern } from "./patterns.ts";

import type { AreaDeclaration, PackageDeclaration } from "../declaration/index.ts";
import type { IRegularForbiddenRuleType } from "dependency-cruiser";

interface AreaContext {
  readonly path: string;
  readonly parentOwned: string;
  readonly checkedSources: string;
  readonly declaration: AreaDeclaration;
}

function areaRules(context: AreaContext): IRegularForbiddenRuleType[] {
  const { path, parentOwned, checkedSources, declaration } = context;
  const ownFiles = ownedPattern({ areas: declaration.areas, path });

  const rules: IRegularForbiddenRuleType[] = [
    // [architectural-prevention] Keep each area's implementation files available only to the deepest declared owner.
    {
      comment: "Other owners must use the area's index entry rather than its implementation files.",
      from: { path: checkedSources, pathNot: ownFiles },
      name: `no-area-implementation-imports:${path}`,
      severity: "error",
      to: { path: ownFiles, pathNot: entryPattern(path) },
    },
  ];

  if (declaration.visibility === VISIBILITY.PRIVATE) {
    // [architectural-prevention] Exclude sibling and descendant owners from a private area's entry without granting inherited access.
    rules.push({
      comment: "Only an area's own files and its immediate declaring owner's files may import a private entry.",
      from: { path: checkedSources, pathNot: alternatives([ownFiles, parentOwned]) },
      name: `no-private-area-access:${path}`,
      severity: "error",
      to: { path: entryPattern(path) },
    });
  }

  for (const area of declaration.areas) {
    rules.push(
      ...areaRules({ checkedSources, declaration: area, parentOwned: ownFiles, path: `${path}/${area.path}` }),
    );
  }

  return rules;
}

export function ownershipRules(options: {
  readonly source: PackageDeclaration & { readonly path: string };
  readonly checkedSources: string;
}): IRegularForbiddenRuleType[] {
  const { source, checkedSources } = options;
  const rootOwned = ownedPattern(source);
  const rules: IRegularForbiddenRuleType[] = [];

  if (source.areas.length > 0) {
    // [architectural-prevention] Prevent descendants from bypassing their source root's entry through imports of root-owned implementation.
    rules.push({
      comment:
        "Declared descendants must use their source root's index entry instead of importing root implementation files.",
      from: { path: alternatives(source.areas.map((area) => directoryPattern(`${source.path}/${area.path}`))) },
      name: `no-source-implementation-imports:${source.path}`,
      severity: "error",
      to: { path: rootOwned, pathNot: entryPattern(source.path) },
    });
  }

  for (const declaration of source.areas) {
    rules.push(
      ...areaRules({ checkedSources, declaration, parentOwned: rootOwned, path: `${source.path}/${declaration.path}` }),
    );
  }

  return rules;
}
