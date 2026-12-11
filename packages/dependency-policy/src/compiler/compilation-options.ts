import type { ICruiseOptions } from "dependency-cruiser";

export function compilationOptions(options: {
  readonly root: string;
  readonly checkedSources: string;
}): ICruiseOptions {
  return {
    // [correctness] Resolve graph paths against the explicitly supplied project root rather than the process working directory.
    baseDir: options.root,
    // [correctness] Keep each package's dependency declarations independent instead of merging unrelated ancestor manifests.
    combinedDependencies: false,
    // [correctness] Stop installed external modules by resolved path without stopping realpathed workspace dependencies classified as npm.
    doNotFollow: { path: "(?:^|/)node_modules/" },
    // [correctness] Resolve package source and type exports with Node ESM conditions instead of ignoring modern package exports.
    enhancedResolveOptions: {
      // [correctness] Include type-only entries alongside Node ESM entries because the graph checks both dependency kinds.
      conditionNames: ["types", "import", "node", "default"],
      // [correctness] Honor explicit package export maps instead of permitting unexported package internals during resolution.
      exportsFields: ["exports"],
      // [correctness] Resolve type-only packages that publish declarations without a runtime main file.
      mainFields: ["types", "typings", "main"],
    },
    // [correctness] Include every registered source root in the same graph so cross-package traversal and ownership use one policy.
    includeOnly: options.checkedSources,
    // [correctness] Derive native folder dependencies and cycles, which dependency-cruiser computes only when metrics are enabled.
    metrics: true,
    // [correctness] Use real paths so workspace links resolve to the registered packages instead of disappearing behind node_modules.
    preserveSymlinks: false,
    // [correctness] Retain type-only dependencies so type imports cannot bypass ownership or cycle rules.
    tsPreCompilationDeps: true,
  };
}
