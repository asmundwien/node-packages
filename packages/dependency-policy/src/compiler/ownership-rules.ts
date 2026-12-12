import { VISIBILITY } from "../declaration/index.ts";

import { alternatives, entryPattern, ownedPattern } from "./patterns.ts";

import type { ModuleDeclaration, PackageDeclaration } from "../declaration/index.ts";
import type { IRegularForbiddenRuleType } from "dependency-cruiser";

interface ModuleContext {
  readonly path: string;
  readonly parentOwned: string;
  readonly checkedSources: string;
  readonly declaration: ModuleDeclaration;
}

function moduleRules(context: ModuleContext): IRegularForbiddenRuleType[] {
  const { path, parentOwned, checkedSources, declaration } = context;
  const ownFiles = ownedPattern({ modules: declaration.modules, path });

  const rules: IRegularForbiddenRuleType[] = [
    {
      comment: "Other owners must use the module's index entry rather than its implementation files.",
      from: { path: checkedSources, pathNot: ownFiles },
      name: `no-module-implementation-imports:${path}`,
      severity: "error",
      to: { path: ownFiles, pathNot: entryPattern(path) },
    },
  ];

  if (declaration.visibility === VISIBILITY.PRIVATE) {
    rules.push({
      comment: "Only a module's own files and its immediate declaring owner's files may import a private entry.",
      from: { path: checkedSources, pathNot: alternatives([ownFiles, parentOwned]) },
      name: `no-private-module-access:${path}`,
      severity: "error",
      to: { path: entryPattern(path) },
    });
  }

  for (const module of declaration.modules) {
    rules.push(
      ...moduleRules({ checkedSources, declaration: module, parentOwned: ownFiles, path: `${path}/${module.path}` }),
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

  const rules: IRegularForbiddenRuleType[] = [
    {
      comment:
        "Declared descendants must use their source root's index entry instead of importing root implementation files.",
      from: { path: checkedSources, pathNot: rootOwned },
      name: `no-source-implementation-imports:${source.path}`,
      severity: "error",
      to: { path: rootOwned, pathNot: entryPattern(source.path) },
    },
  ];

  for (const declaration of source.modules) {
    rules.push(
      ...moduleRules({
        checkedSources,
        declaration,
        parentOwned: rootOwned,
        path: `${source.path}/${declaration.path}`,
      }),
    );
  }

  return rules;
}
