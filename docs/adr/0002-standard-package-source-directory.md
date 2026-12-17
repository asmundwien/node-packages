---
status: accepted
---

# Standard package source directory

Workspace package source lives in `src`, and package configuration lives beside `package.json`. A fixed source directory lets shared tooling locate source without a per-package source parameter.

Follow the [architectural enforcement rules](../../AGENTS.md#architectural-enforcement), [source ownership contract](../../packages/dependency-policy/README.md), and [colocated test policy](../../packages/lint/docs/reference.md#localrequire-colocated-unit-tests).

## Integrated tooling

Assign each invariant to one tool with the required information. Filesystem validation owns declared structure; ESLint owns colocated-test restrictions. Run every tool in the quality gate.

Analysis roots must represent actual execution and public contracts. Do not make every source file an entry to suppress unused-code findings. Keep prohibited dependencies visible until validation rather than filtering them out of the graph.
