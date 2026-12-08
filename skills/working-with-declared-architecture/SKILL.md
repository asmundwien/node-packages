---
name: working-with-declared-architecture
description: Use when changing a package governed by declared module ownership, private interfaces, dependency layers, or growth budgets, especially when architecture checks reject a feature or a proposed split.
---

# Working with declared architecture

Change implementation and its architectural declaration together. Preserve protected constraints, not an obsolete arrangement of modules.

## Procedure

1. Read the package's tooling entrypoint and declared imports. Identify the architecture declaration, protected policy authority, and authoritative check commands. Completion means knowing which values describe structure and which constrain it.
2. Identify the affected owners, interfaces, layer edges, external targets, and effective growth limits. Use explain output when available. Check the declarations rather than infer permission from a filename or rationale.
3. Decide where the responsibility belongs. If the current module no longer fits, create a cohesive module or replace it with a group of owned modules. Declare actual interfaces and dependencies, migrate callers, and remove obsolete interfaces. A split must reduce caller knowledge or separate responsibility.
4. Classify each declaration change by its effect using the table below. Update ordinary architecture without requesting approval. If a protected constraint still prevents the design, propose the narrow exception, its accepted pattern, and remaining risk to the human. Do not implement that exception before approval.
5. Run fresh authoritative architecture checks and the relevant implementation and caller checks after the final edit. Treat unexpected failures as evidence about ownership or contracts. Reconsider the design before changing policy.
6. Deliver the structural decision, migrated interfaces, and exact verification commands and observed results. State any remaining approval requirement. A passing schema proves declared shape, not truthful responsibility or cohesive design.

## Authority reference

| Change                                                                                                                       | Decision                                              |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Create, split, rename, regroup, or remove a module while retaining coverage and protected limits                             | Agent-owned architecture                              |
| Revise declared module or layer dependencies to represent a cohesive design within protected role and interface restrictions | Agent-owned architecture                              |
| Add an interface that exposes owner-controlled behavior needed by callers                                                    | Agent-owned architecture                              |
| Raise a ceiling, exclude checked files, disable a check, or widen an approved exception                                      | Human-approved policy change                          |
| Rename a layer or expose a private helper solely to evade an obligation                                                      | Enforcement weakening, regardless of the edited field |

For example, a module exceeds its implementation budget while adding persistence. Move persistence responsibility into a declared module with a persistence interface, migrate callers, and declare the required layer edge if protected roles permit it. The new ordinary edge does not need human approval. Raising the budget or re-exporting unrelated private helpers to satisfy the checker does.

## Common mistakes and decision red flags

| Reason given                                          | Required response                                                                                                              |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| "Layer allowlists can never change without approval." | Distinguish ordinary declared edges from protected dependency restrictions. Evaluate the design and its effect.                |
| "Moving helpers gets the count green."                | Identify the new module's responsibility, interface, and reduction in caller knowledge. If none changes, reconsider the split. |
| "The editable declaration permits this exception."    | Editable structure does not grant policy authority. Request approval for actual weakening.                                     |
| "An earlier structural run passed."                   | Run the complete structural checks again after filesystem changes.                                                             |
| "The deadline makes this exception necessary."        | Keep protected policy unchanged and report the unresolved constraint.                                                          |
