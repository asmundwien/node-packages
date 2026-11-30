# Runtime and language baseline

Use Node.js 26 LTS for development and as the consumer minimum. Browser applications retain their own runtime targets. Pin developer toolchain versions; consumers need not match patch versions.

Use a fixed yearly ECMAScript baseline supported by the runtime and compiler so compiler upgrades cannot silently expand runtime requirements.

Review the baseline when a new Node.js LTS major arrives; adoption requires an explicit decision.

## References

- [Node.js release policy](https://nodejs.org/en/about/previous-releases)
- [Published ECMAScript standard](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
