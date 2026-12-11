import type { ICruiseOptions } from "dependency-cruiser";

export function compilationOptions(options: {
  readonly root: string;
  readonly checkedSources: string;
}): ICruiseOptions {
  return {
    baseDir: options.root,
    combinedDependencies: false,
    // Stop external modules by path so realpathed workspace dependencies remain traversable even when classified as npm.
    doNotFollow: { path: "(?:^|/)node_modules/" },
    enhancedResolveOptions: {
      conditionNames: ["types", "import", "node", "default"],
      exportsFields: ["exports"],
      mainFields: ["types", "typings", "main"],
    },
    includeOnly: options.checkedSources,
    // Native folder cycle detection requires dependency-cruiser's metrics.
    metrics: true,
    preserveSymlinks: false,
    // Include type-only edges in ownership and cycle checks.
    tsPreCompilationDeps: true,
  };
}
