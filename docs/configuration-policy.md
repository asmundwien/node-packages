# Configuration policy

The lint and compiler packages constrain agent-generated code to reduce human review burden. Require a concrete risk or deliberate convention, not a prior incident. Fix the underlying concern rather than evade a check.

## Decision rationale

Put exactly one single-line rationale comment immediately before each configuration decision, including overrides. Explain the value, tradeoffs, requirements, and exceptions in that line. Use applicable purposes in this order:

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

## Exceptions

Exceptions require human approval, a narrow scope, a concrete reason, and an accepted code pattern. Expanding the scope or pattern requires renewed approval. Agents must not approve or broaden their own exceptions.

List reviewed implementation exceptions explicitly so new files do not inherit their permissions. Use finite adjusted ceilings for size, complexity, and arity. Exceptions for mutable framework input types retain checks against caller-owned property mutation.
