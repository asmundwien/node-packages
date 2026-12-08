# Configuration policy

The lint, compiler, and formatting packages constrain agent-generated code to reduce human review burden. Require a concrete risk or deliberate convention, not a prior incident. Fix the underlying concern rather than evade a check.

## Decision rationale

Record rationale with each configuration decision, including adjustments and exceptions. Use structured metadata when the owning configuration interface supports it. Otherwise put one single-line rationale comment immediately before the decision. State the protected outcome or chosen convention and the concrete risk, cost or conflicting contract. Include tradeoffs, prerequisites and scope when they affect the decision. Use applicable purposes in this order:

| Purpose                    | Intent                                                                        |
| -------------------------- | ----------------------------------------------------------------------------- |
| `correctness`              | Prevent bugs, unsafe operations, and broken contracts.                        |
| `architectural-prevention` | Restrict risks in complexity, coupling, ownership, effects, and resource use. |
| `standardization`          | Choose predictable source and tooling conventions.                            |
| `enforcement-integrity`    | Preserve checks and prevent bypasses.                                         |

Structured rule decisions distinguish `enforce`, `relax`, and `omit`. A relaxation may retain error severity while changing permitted inputs or limits. An omission records a deliberate exclusion without emitting a setting. See [protected lint policy](../packages/lint/docs/reference.md#protected-policy) for the decision contract.

For comment-based configurations, use `// [purpose, ...] Reason.` for enforced requirements, `// [purpose, ...] Relax (reason): Explanation.` for relaxed requirements, and `// [purpose, ...] Omit (reason): name; explanation.` for deliberate exclusions. Do not duplicate structured rationale in comments.

For relaxations and omissions, purposes describe the relaxed requirement. Choose a reason:

| Reason          | Required rationale                                                     |
| --------------- | ---------------------------------------------------------------------- |
| `covered`       | Replacement check and its prerequisites.                               |
| `compatibility` | Conflicting contract, required pattern, and affected scope.            |
| `scope`         | Accepted pattern or trusted input, excluded scope, and remaining risk. |

Explain what would be lost without the decision, not just what the diagnostic says. If that is unclear, reassess the rule choice or the code's responsibilities rather than inventing a justification.

## Exceptions

Exceptions require human approval, a narrow scope, a concrete reason, and an accepted code pattern. Expanding the scope or pattern requires renewed approval. Agents must not approve or broaden their own exceptions.

List reviewed implementation exceptions explicitly so new files do not inherit their permissions. Use finite adjusted ceilings for size, complexity, and arity. Exceptions for mutable framework input types retain checks against caller-owned property mutation.

## Architecture changes

Follow the current architecture while it fits the work. When concrete implementation needs expose a missing capability or a harmful constraint, revise the architecture and its canonical documentation rather than force the implementation into an unsuitable design. Prefer supported ecosystem behavior over additional custom machinery. Agents may create, split, rename, regroup, and remove modules and revise their declared dependencies while preserving protected constraints. Raising a ceiling, adding an exclusion, widening an exception, or reclassifying code solely to evade an obligation requires human approval, regardless of which declaration field changes.
