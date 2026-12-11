import { compilationOptions } from "./compilation-options.ts";
import { ownershipRules } from "./ownership-rules.ts";
import { alternatives, directoryPattern } from "./patterns.ts";
import { sourceRules } from "./source-rules.ts";

import type { RegisteredPackage } from "../declaration/index.ts";
import type { IConfiguration, IRegularForbiddenRuleType } from "dependency-cruiser";

function packageFolderRules(packages: readonly RegisteredPackage[]): IRegularForbiddenRuleType[] {
  return packages.map<IRegularForbiddenRuleType>((registration) => {
    return {
      // [architectural-prevention] Check native folder cycles across registered package boundaries without treating package aggregation as a complete cycle check.
      comment: "Native folder dependencies between registered packages must not form cycles.",
      from: { path: `^${RegExp.escape(registration.path)}(?:/|$)` },
      name: `no-cross-package-folder-cycles-${registration.path}`,
      scope: "folder",
      severity: "error",
      // [correctness] Match only other registered packages so cycles inside the declaring package do not become cross-package violations.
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
    // [architectural-prevention] Compile ownership and file constraints into one native rule set instead of running separate package graphs.
    forbidden: [
      ...sourceRules(checkedSources),
      ...packageFolderRules(project.packages),
      ...sources.flatMap((source) => ownershipRules({ checkedSources, source })),
    ],
    // [correctness] Use one explicit root and one global resolver contract for every registered source.
    options: compilationOptions({ checkedSources, root: project.root }),
  };
}
