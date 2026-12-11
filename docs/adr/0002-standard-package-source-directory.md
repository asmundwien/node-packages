---
status: accepted
---

# Standard package source directory

Workspace package source lives in `src`, and package configuration lives beside `package.json`. A fixed source directory lets shared tooling locate source without a per-package source parameter.

Packages may build interfaces that implicitly follow this standard.
