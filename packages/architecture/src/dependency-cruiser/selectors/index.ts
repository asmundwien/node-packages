export interface ModuleSelectors {
  readonly entry: string;
  readonly implementation: string;
  readonly owner: string;
}

export function moduleSelectors(declaration: {
  readonly children: readonly { readonly path: string }[];
  readonly path: string;
}): ModuleSelectors {
  const directory = `${RegExp.escape(declaration.path)}/`;

  const childDirectories = declaration.children
    .map((child) => RegExp.escape(child.path.slice(declaration.path.length + 1)))
    .join("|");

  const childExclusion = childDirectories === "" ? "" : `(?!(?:${childDirectories})/)`;

  const owner = `^${directory}${childExclusion}`;

  const index = String.raw`index\.(?:mjs|ts|mts|cts|js|cjs|jsx|tsx)$`;

  return {
    entry: `^${directory}${index}`,
    implementation: `${owner}(?!${index})`,
    owner,
  };
}
