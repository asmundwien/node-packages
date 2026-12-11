# Configuration policy

The lint package constrains agent-generated code to reduce human review burden. This policy governs configuration decisions in `packages/lint` and consumer adjustments to its ESLint policy. Require a concrete risk or deliberate convention, not a prior incident. Fix the underlying concern rather than evade a check.

## Decision rationale

In `packages/lint`, put exactly one single-line rationale comment immediately before each configuration decision, including overrides. State the protected outcome or chosen convention and the concrete risk, cost or conflicting contract. Include tradeoffs, prerequisites and scope when they affect the decision. Use applicable purposes in this order:

| Purpose                    | Intent                                                                        |
| -------------------------- | ----------------------------------------------------------------------------- |
| `correctness`              | Prevent bugs, unsafe operations, and broken contracts.                        |
| `architectural-prevention` | Restrict risks in complexity, coupling, ownership, effects, and resource use. |
| `standardization`          | Choose predictable source and tooling conventions.                            |
| `enforcement-integrity`    | Preserve checks and prevent bypasses.                                         |

Use `// [purpose, ...] Reason.` for enforced requirements. For relaxed requirements, use `// [purpose, ...] Off (reason): Explanation.` For deliberate exclusions, use `// [purpose, ...] Omit (reason): name; explanation.` Record exclusions without adding ineffective settings.

For `Off` and `Omit`, labels describe the relaxed requirement. Choose a reason:

| Reason          | Required rationale                                                     |
| --------------- | ---------------------------------------------------------------------- |
| `covered`       | Replacement check and its prerequisites.                               |
| `compatibility` | Conflicting contract, required pattern, and affected scope.            |
| `scope`         | Accepted pattern or trusted input, excluded scope, and remaining risk. |

Explain what would be lost without the decision, not just what the diagnostic says. If that is unclear, reassess the rule choice or the code's responsibilities rather than inventing a justification.

## Exceptions

Exceptions require human approval, a narrow scope, a concrete reason, and an accepted code pattern. Expanding the scope or pattern requires renewed approval. Agents must not approve or broaden their own exceptions.

List reviewed implementation exceptions explicitly so new files do not inherit their permissions. Use finite adjusted ceilings for size, complexity, and arity. Exceptions for mutable framework input types retain checks against caller-owned property mutation.
