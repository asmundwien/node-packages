# Maintaining compiler standards

Follow the [repository contributing guide](../../../docs/contributing.md). The [consumer interface](../README.md) defines preset selection, project scope, and type checking.

## Layer intent

```text
+----------------------------------------+
| Shared source policy                   |
| Correctness, erasable syntax,          |
| source execution without emission      |
+----------------------------------------+
                    |
                    v
+----------------------------------------+
| Node standard                          |
| Runtime APIs and module semantics      |
+----------------------------------------+
                    |
                    v
+----------------------------------------+
| Node with checked JavaScript           |
| The same standard across both languages|
+----------------------------------------+
```

The shared source policy is private. It owns requirements that apply to every supported standard. Runtime standards add a complete environment. Language variants retain their runtime standard and extend which source languages receive checking.

Place a change in the lowest layer whose entire set of consumers needs it. Keep runtime-specific choices out of shared source policy. A variant must preserve its parent standard rather than copy it or weaken it.

## Adding or adjusting a standard

Expose complete standards for concrete consumer requirements. Keep reusable policy pieces private so consumers do not have to assemble a valid combination. Add an export only when an actual project needs a distinct environment or checking contract.

Project-specific paths remain local:

```text
complete standard ----+
                      +----> compiler project
local input files ----+
```

A different file selection does not require another standard. Keep compiler policy in the presets and file selection in the consuming project.

## Verification

Compile accepted source and rejected alternatives through each affected public preset. Cover source-execution compatibility and absence of emitted output. For language variants, include valid mixed-language inputs and invalid JavaScript types. Preserve [lint's compiler requirements](../../lint/docs/reference.md#compiler-checks), and run the affected consumer projects.
