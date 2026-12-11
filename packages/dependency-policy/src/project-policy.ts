import path from "node:path";

import { compilePolicy } from "./compiler/index.ts";
import { assertDisjoint, directoryPath } from "./declaration/index.ts";
import { loadProject } from "./loader/index.ts";

import type { IConfiguration } from "dependency-cruiser";

export interface ProjectOptions {
  readonly root: string;
}

export interface ProjectPolicy {
  readonly package: (path: string) => ProjectPolicy;
  readonly build: () => Promise<IConfiguration>;
}

class ProjectPolicyBuilder implements ProjectPolicy {
  readonly #root: string;
  readonly #packages: string[] = [];

  public constructor(root: string) {
    this.#root = root;
  }

  public package(packagePath: string): this {
    const directory = directoryPath(packagePath);

    assertDisjoint(this.#packages, directory);
    this.#packages.push(directory);

    return this;
  }

  public async build(): Promise<IConfiguration> {
    const paths = [...this.#packages];
    const project = await loadProject({ paths, root: this.#root });

    return compilePolicy(project);
  }
}

export function projectPolicy(options: ProjectOptions): ProjectPolicy {
  if (!path.isAbsolute(options.root)) {
    throw new TypeError(`The dependency policy project root must be an absolute directory: ${options.root}`);
  }

  return new ProjectPolicyBuilder(path.resolve(options.root));
}
