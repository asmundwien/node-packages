# Dependency policy

Dependency policy describes which source files own implementation details and which entries other owners may import.

## Language

**Project policy**:
The set of explicitly registered packages checked together.
_Avoid_: Package discovery

**Package policy**:
A package's declaration of areas within its implicit `src` source root.

**Source root**:
A package's `src` directory, which establishes ownership of source files.

**Area**:
A named child directory with public or private visibility inside a package's `src` directory or another area.
_Avoid_: Module

**Owner**:
The deepest declared area containing a file, or its source root when no area contains it. Undeclared directories do not introduce owners.

**Declaring owner**:
The source root or area that directly contains an area's declaration.

**Entry**:
An area's JavaScript or TypeScript `index` file, through which another permitted owner may import that area.

**Implementation file**:
A file that other owners cannot import directly. An area's entry is the exception when its visibility permits the import.

**Public**:
Visibility that permits any checked source to import an area's entry, without granting access to its implementation files.

**Private**:
Visibility that permits only an area's own files and files owned by its immediate declaring owner to import its entry. Siblings and other descendants of that declaring owner do not receive access.

**Cross-package folder cycle**:
A directed cycle between source folders that crosses registered package boundaries. Opposing imports between packages do not form a folder cycle when they connect unrelated folders.

**Workspace manifest cycle**:
A directed cycle between workspace packages through their declared manifest dependencies, distinct from a cycle in source imports.
