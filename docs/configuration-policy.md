# Configuration policy

The lint and compiler packages constrain agent-generated code to reduce human review burden. Require a concrete risk or deliberate convention, not a prior incident. Fix the underlying concern rather than evade a check.

## Decision rationale

Put exactly one single-line rationale comment immediately before each configuration decision, including overrides. State the protected outcome or chosen convention and the concrete risk, cost or conflicting contract that motivates it. Include tradeoffs, prerequisites and scope when they affect the decision. Use applicable purposes in this order:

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

A rationale explains the decision rather than restating the diagnostic. A future reader should understand what would be lost if the decision were removed. If that reason is unclear, reassess the rule choice and the code's responsibilities instead of inventing a justification. Treat unclear intent as an architectural problem in both shared policy packages and consuming projects.

## Exceptions

Exceptions require human approval, a narrow scope, a concrete reason, and an accepted code pattern. Expanding the scope or pattern requires renewed approval. Agents must not approve or broaden their own exceptions.

List reviewed implementation exceptions explicitly so new files do not inherit their permissions. Use finite adjusted ceilings for size, complexity, and arity. Exceptions for mutable framework input types retain checks against caller-owned property mutation.
