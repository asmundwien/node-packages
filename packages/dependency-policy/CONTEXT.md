# Dependency policy

Required source structure and import permissions between owners.

## Language

**Project policy**
The packages explicitly registered for joint dependency checking.

**Package policy**
A package's required file and module declarations within its source root.

**Source root**
A package's `src` container.

**Module**
A declared child directory with its own owner and visibility.

**Closed inventory**
The permitted source paths, determined by declarations and optional colocated tests.

**Owner**
The deepest declared module containing a file, or its source root when no module contains it. File subdirectories do not introduce owners.

**Declaring owner**
The module or source root that directly declares a child module.

**Entry**
An owner's index file.

**Implementation file**
An owner's non-entry source file.

**Visibility**
Public or private access to a module's entry. See the [access rules](./README.md#ownership-and-imports).
