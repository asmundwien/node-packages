import type { IRegularForbiddenRuleType } from "dependency-cruiser";

export function sourceRules(checkedSources: string): IRegularForbiddenRuleType[] {
  return [
    {
      comment: "Registered source files must not form dependency cycles, including through type-only imports.",
      from: { path: checkedSources },
      name: "no-file-cycles",
      severity: "error",
      to: { circular: true, path: checkedSources },
    },
    {
      comment: "Registered sources may not depend on unregistered project source roots.",
      from: { path: checkedSources },
      name: "no-unregistered-source-dependencies",
      severity: "error",
      to: { path: "(?:^|/)src/", pathNot: checkedSources },
    },
  ];
}
