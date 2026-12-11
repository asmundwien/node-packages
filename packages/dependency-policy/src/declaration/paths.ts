import nodePath from "node:path";

function isInvalidSegment(segment: string): boolean {
  return segment === "." || segment === ".." || segment.trim() !== segment || /[\p{Cc}*?[\]{}:]/u.test(segment);
}

export function directoryPath(path: string): string {
  const portablePath = path.replaceAll("\\", "/");

  if (nodePath.isAbsolute(portablePath) || portablePath.startsWith("/")) {
    throw new TypeError(`Expected a literal relative directory, received ${JSON.stringify(path)}`);
  }

  const segments = portablePath.split("/").filter((segment) => segment.length > 0);

  if (segments.length === 0 || segments.some((segment) => isInvalidSegment(segment))) {
    throw new TypeError(`Invalid literal relative directory ${JSON.stringify(path)}`);
  }

  return segments.join("/");
}

export function assertDisjoint(paths: readonly string[], candidate: string): void {
  const conflict = paths.find(
    (path) => path === candidate || path.startsWith(`${candidate}/`) || candidate.startsWith(`${path}/`),
  );

  if (conflict !== undefined) {
    throw new TypeError(
      `Duplicate or overlapping directories ${JSON.stringify(conflict)} and ${JSON.stringify(candidate)}`,
    );
  }
}
