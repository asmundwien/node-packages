import { compilationOptions } from "./compilation-options.ts";
import { ownershipRules } from "./ownership-rules.ts";
import { alternatives, directoryPattern } from "./patterns.ts";
import { sourceRules } from "./source-rules.ts";

import type { RegisteredPackage } from "../declaration/index.ts";
import type { IConfiguration, IRegularForbiddenRuleType } from "dependency-cruiser";

function packageFolderRules(packages: readonly RegisteredPackage[]): IRegularForbiddenRuleType[] {
  return packages.map<IRegularForbiddenRuleType>((registration) => {
    return {
      comment: "Native folder cycles must not cross registered package boundaries.",
      from: { path: `^${RegExp.escape(registration.path)}(?:/|$)` },
      name: `no-cross-package-folder-cycles-${registration.path}`,
      scope: "folder",
      severity: "error",
      to: {
        circular: true,
        path: alternatives(
          packages
            .values()
            .filter((target) => target.path !== registration.path)
            .map((target) => `^${RegExp.escape(target.path)}(?:/|$)`)
            .toArray(),
        ),
      },
    };
  });
}

export function compilePolicy(project: {
  readonly root: string;
  readonly packages: readonly RegisteredPackage[];
}): IConfiguration {
  const sources = project.packages.map((registration) => {
    return {
      areas: registration.declaration.areas,
      path: `${registration.path}/src`,
    };
  });

  const checkedSources = alternatives(sources.map((source) => directoryPattern(source.path)));

  return {
    forbidden: [
      ...sourceRules(checkedSources),
      ...packageFolderRules(project.packages),
      ...sources.flatMap((source) => ownershipRules({ checkedSources, source })),
    ],
    options: compilationOptions({ checkedSources, root: project.root }),
  };
}
