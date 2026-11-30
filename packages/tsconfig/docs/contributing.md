# Contributing to @asmundwien/tsconfig

Use this guide when changing the compiler presets. Follow the [repository contributing guide](../../../docs/contributing.md) for workspace setup and the [shared configuration policy](../../../docs/configuration-policy.md) for rationale and exceptions. Consumer setup and compatibility belong in the [package README](../README.md).

Keep shared source policy in `base.json` and runtime requirements in environment presets. Leave project-specific file selection and build options to consumers. Keep each option's authoritative rationale in the comments in [base.json](../src/base.json) or [node.json](../src/node.json), rather than duplicating it here.

## Verification

Run compiler checks in a project using each affected preset. Preserve the [lint compatibility requirements](../../lint/docs/reference.md#compiler-checks).
