import type { IRegularForbiddenRuleType } from "dependency-cruiser";

export function sourceRules(checkedSources: string): IRegularForbiddenRuleType[] {
  const testFiles = "\\.test\\.(?:[cm]?[jt]s|[jt]sx)$";

  return [
    {
      comment: "Registered source files must not form dependency cycles, including through type-only imports.",
      from: { path: checkedSources },
      name: "no-file-cycles",
      severity: "error",
      to: { circular: true, path: checkedSources },
    },
    {
      comment: "Non-test source files must not import .test files; test-to-test imports are allowed.",
      from: { path: checkedSources, pathNot: testFiles },
      name: "no-production-test-imports",
      severity: "error",
      to: { path: testFiles },
    },
  ];
}
