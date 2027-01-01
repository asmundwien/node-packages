## Compatibility

The packages have no consumers yet. Breaking changes are acceptable; backward compatibility is not required.

## Architectural enforcement

This repository's ecosystem uses strict agentic rules to minimize drift and force coherent structure. Apply these rules when designing interfaces, changing implementation, and resolving policy violations.

- Keep interfaces simple and explicit. Private visibility and strict enforcement are the defaults. Callers must declare permitted structure and dependencies through the interface.
- Accept additional configuration when strictness requires it. Keep the interface concise, consistent, and readable so callers can understand and maintain those declarations. Reduce configuration burden through interface design, not by weakening enforcement or leaving permissions implicit.
- Public modules are exceptions. Declare public visibility explicitly and justify the access required by their consumers. Keep implementation details private.
- Enforce declared structure as a closed contract. Reject undeclared files, directories, and dependency relationships, including files that no other file imports. Define repeated structures once as reusable contracts and enforce each instance.
- Do not add escape hatches, blanket exclusions, permissive fallbacks, or implicit ownership that allow code to bypass the declared contract. Express legitimate variation explicitly through the same interface without weakening unrelated instances.
- Treat a rule violation as evidence that an architectural threshold has been breached. Rewrite or reorganize the responsible code to satisfy the rule. Do not raise limits, broaden visibility, disable checks, or weaken the rule to accommodate the violation.
- Verify both permitted behavior and rejection of violations. Passing checks must demonstrate compliance with the declared contract, not merely the absence of detected errors.

### Responding to architectural pressure

Use these signals to decide what to redesign. A split must make a responsibility easier to understand or enforce. If a reviewer still has to follow every extracted helper to understand one decision, reconsider the split. Rewrite the affected modules when a local change cannot resolve the pressure.

| Pressure                                  | Expected response                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| A function becomes too complex            | Extract a meaningful operation with its own contract.                                                             |
| A file grows too large                    | Separate responsibilities that change independently.                                                              |
| A file acquires too many dependencies     | Identify which decisions a cohesive module could own for the caller.                                              |
| A module accumulates implementation files | Reconsider which responsibilities belong together and give distinct ones their own owners.                        |
| A module depends on many shared modules   | Check whether the caller coordinates work that belongs behind one interface.                                      |
| A shared module gains a consumer          | Name the behavior the consumers need in common and justify the access each needs. Keep unrelated helpers private. |

## Maitenance

Prefer existing ecosystem tooling over custom machinery, and adapt conventions when that removes unnecessary complexity. Tooling choices must preserve the architectural enforcement rules above. Reduced maintenance does not justify weakening those rules.

## Documentation

### All documentation must be canonical

Documentation is never historical unless that is its explicit purpose. Describe the current behavior, contracts and procedures as the authoritative reference. Omit implementation history, future plans, status commentary and lists of what the system does not do. Update it alongside implementation changes. This also applies to comments and jsdocs.

### Never repeat yourself

Keep each fact in one authoritative location and link to it elsewhere.

## Installing node modules locally

Unless you have a very spesiffic reason not to, always use package versions that satisfy the default waiting period enforced by `pnpm`.
