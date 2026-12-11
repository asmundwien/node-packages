import type { IRegularForbiddenRuleType } from "dependency-cruiser";

export function sourceRules(checkedSources: string): IRegularForbiddenRuleType[] {
  const testFiles = "\\.test\\.(?:[cm]?[jt]s|[jt]sx)$";

  return [
    // [architectural-prevention] Reject native file cycles across all registered sources, including dependencies used only by TypeScript.
    {
      comment: "Source files must not form dependency cycles.",
      from: { path: checkedSources },
      name: "no-file-cycles",
      severity: "error",
      to: { circular: true, path: checkedSources },
    },
    // [correctness] Prevent production files from depending on executable test modules while allowing test-to-test imports.
    {
      comment: "Production source must not import .test files.",
      from: { path: checkedSources, pathNot: testFiles },
      name: "no-production-test-imports",
      severity: "error",
      to: { path: testFiles },
    },
  ];
}
