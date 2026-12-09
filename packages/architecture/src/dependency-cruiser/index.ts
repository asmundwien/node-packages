import { moduleSelectors } from "./selectors/index.ts";

import type { IConfiguration, IRegularForbiddenRuleType } from "dependency-cruiser";

export const MODULE_VISIBILITY = {
  PRIVATE: "private",
  PUBLIC: "public",
} as const;

export type ModuleVisibility = (typeof MODULE_VISIBILITY)[keyof typeof MODULE_VISIBILITY];

export interface ModuleDeclaration {
  readonly children: readonly ModuleDeclaration[];
  readonly path: string;
  readonly visibility: ModuleVisibility;
}

const sourceFiles = "^src/";

/**
 * Append privacy rules for a module and its descendants to the owned rule array.
 * @param forbidden The compiler-owned rule buffer.
 * @param declaration The module subtree to compile.
 * @param parentOwner The direct parent's ownership pattern.
 */
function addModuleRules(
  forbidden: IRegularForbiddenRuleType[],
  declaration: ModuleDeclaration,
  parentOwner?: string,
): void {
  const selectors = moduleSelectors(declaration);

  forbidden.push({
    comment: `Import ${declaration.path}/index instead of its implementation files from another module.`,
    from: { path: sourceFiles, pathNot: selectors.owner },
    name: `module-entry-only:${declaration.path}`,
    severity: "error",
    to: { path: selectors.implementation },
  });

  if (parentOwner !== undefined && declaration.visibility === "private") {
    forbidden.push({
      comment: `Only ${declaration.path} and its direct parent module may import this private module's index.`,
      from: {
        path: sourceFiles,
        pathNot: [selectors.owner, parentOwner],
      },
      name: `private-module-parent-only:${declaration.path}`,
      severity: "error",
      to: { path: selectors.entry },
    });
  }

  for (const child of declaration.children) {
    addModuleRules(forbidden, child, selectors.owner);
  }
}

/**
 * Compile the public `src` root and its declared modules without modifying them.
 * @param root The public source root.
 * @returns The dependency-cruiser configuration.
 */
export function compileArchitecture(root: ModuleDeclaration): IConfiguration {
  const testFiles = String.raw`^src/.*\.test\.[^/]+$`;

  const forbidden: IRegularForbiddenRuleType[] = [
    {
      comment: "Non-test modules must not depend on test modules.",
      from: { path: sourceFiles, pathNot: testFiles },
      name: "not-to-test",
      severity: "error",
      to: { path: testFiles },
    },
  ];

  addModuleRules(forbidden, root);

  return {
    extends: "dependency-cruiser/configs/recommended-strict",
    forbidden,
    options: {
      detectJSDocImports: true,
      doNotFollow: { path: "(?:^|/)node_modules/" },
      includeOnly: sourceFiles,
      tsPreCompilationDeps: true,
    },
  };
}
