import type { ModuleDeclaration } from "../declaration/index.ts";

export function alternatives(patterns: readonly string[]): string {
  return patterns.length === 0 ? "(?!)" : `(?:${patterns.join("|")})`;
}

export function directoryPattern(path: string): string {
  return `^${RegExp.escape(path)}/`;
}

export function entryPattern(path: string): string {
  return String.raw`^${RegExp.escape(path)}/index\.(?:[cm]?[jt]s|[jt]sx|d\.[cm]?ts)$`;
}

export function ownedPattern(owner: { readonly path: string; readonly modules: readonly ModuleDeclaration[] }): string {
  const directory = directoryPattern(owner.path);

  if (owner.modules.length === 0) {
    return directory;
  }

  const children = alternatives(owner.modules.map((module) => RegExp.escape(module.path)));

  return `${directory}(?!${children}(?:/|$))`;
}
