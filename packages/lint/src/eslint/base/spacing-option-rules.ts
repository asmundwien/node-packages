const singlelineBinding = {
  lineMode: 'singleline',
  selector: ':matches(VariableDeclaration, ExportNamedDeclaration[declaration.type="VariableDeclaration"])',
} as const;

export const spacingRulesOptions = {
  '@stylistic/lines-around-comment': [{
    allowArrayStart: true,
    allowBlockStart: true,
    allowClassStart: true,
    allowEnumStart: true,
    allowInterfaceStart: true,
    allowModuleStart: true,
    allowObjectStart: true,
    allowTypeStart: true,
    applyDefaultIgnorePatterns: false,
    beforeBlockComment: true,
    beforeLineComment: true,
  }],
  '@stylistic/no-multiple-empty-lines': [{ max: 1, maxBOF: 0, maxEOF: 0 }],
  '@stylistic/padding-line-between-statements': [
    { blankLine: 'always', next: '*', prev: 'import' },
    { blankLine: 'always', next: { selector: 'Program > :not(ImportDeclaration)' }, prev: '*' },
    { blankLine: 'always', next: '*', prev: { selector: 'Program > :not(ImportDeclaration)' } },
    { blankLine: 'always', next: ['function', 'class', 'interface', 'type'], prev: '*' },
    { blankLine: 'always', next: '*', prev: ['function', 'class', 'interface', 'type'] },
    { blankLine: 'always', next: ['multiline-const', 'multiline-let', 'multiline-var', 'multiline-using'], prev: '*' },
    { blankLine: 'always', next: '*', prev: ['multiline-const', 'multiline-let', 'multiline-var', 'multiline-using'] },
    { blankLine: 'always', next: ['return', 'if', 'switch', 'try', 'for', 'while', 'do'], prev: '*' },
    { blankLine: 'always', next: '*', prev: 'block-like' },
    { blankLine: 'any', next: 'import', prev: 'import' },
    { blankLine: 'any', next: singlelineBinding, prev: singlelineBinding },
    {
      blankLine: 'any',
      next: { selector: ':matches(TSDeclareFunction, FunctionDeclaration, ExportNamedDeclaration[declaration.type="TSDeclareFunction"], ExportNamedDeclaration[declaration.type="FunctionDeclaration"])' },
      prev: { selector: ':matches(TSDeclareFunction, ExportNamedDeclaration[declaration.type="TSDeclareFunction"])' },
    },
  ],
} as const;
