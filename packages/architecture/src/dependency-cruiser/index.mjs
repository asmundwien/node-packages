import { moduleSelectors } from "./selectors/index.mjs";

/**
@typedef {{
  readonly children: readonly ModuleDeclaration[],
  readonly path: string,
  readonly visibility: 'public' | 'private'
}} ModuleDeclaration
*/

const sourceFiles = "^src/";

/**
Append privacy rules for a module and its descendants to the owned rule array.
@param {import('dependency-cruiser').IRegularForbiddenRuleType[]} forbidden
@param {ModuleDeclaration} declaration
@param {string} [parentOwner]
@returns {void}
*/
function addModuleRules(forbidden, declaration, parentOwner) {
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
Compile the public `src` root and its declared modules without modifying them.
@param {ModuleDeclaration} root
@returns {import('dependency-cruiser').IConfiguration}
*/
export function compileArchitecture(root) {
  const testFiles = String.raw`^src/.*\.test\.[^/]+$`;

  /**
  @type {import('dependency-cruiser').IRegularForbiddenRuleType[]}
  */
  const forbidden = [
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
