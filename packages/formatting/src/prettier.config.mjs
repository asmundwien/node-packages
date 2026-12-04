/**
@type {import('prettier').Config}
*/
export default {
  // [standardization] Wrap at 120 columns so typed expressions fit without forcing the narrower default layout on every consumer.
  printWidth: 120,

  // [standardization] Use single quotes in JavaScript and TypeScript to match the shared source convention.
  singleQuote: true,
};
 