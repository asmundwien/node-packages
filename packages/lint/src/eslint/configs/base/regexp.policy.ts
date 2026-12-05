import { materializeRules } from '../../configuration/materialize-rules.ts';

import { regexpRulesOptions } from './regexp.options.ts';

import type { RuleDecisions } from '../../configuration/materialize-rules.ts';

export const regexpRules = materializeRules({
  'regexp/confusing-quantifier': {
    configuration: ['error', ...regexpRulesOptions['regexp/confusing-quantifier']],
    explanation:
      'Reject quantifiers over possibly empty expressions because their counts can misrepresent the minimum accepted input length.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-contradiction-with-assertion': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-contradiction-with-assertion']],
    explanation:
      'Catch regex elements that contradict nearby assertions before an intended matching branch becomes impossible.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-empty-alternative': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-empty-alternative']],
    explanation: 'Reject empty regex alternatives so an unintended empty match cannot bypass the other alternatives.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-empty-character-class': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-empty-character-class']],
    explanation:
      'Catch character classes that cannot match any input, including constructor patterns and Unicode sets.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-empty-lookarounds-assertion': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-empty-lookarounds-assertion']],
    explanation:
      'Reject empty lookarounds because they accept or reject unconditionally instead of testing the intended input.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-invalid-regexp': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-invalid-regexp']],
    explanation:
      'Catch invalid constructor patterns and duplicate or incompatible flags before regex compilation throws at runtime.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-lazy-ends': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-lazy-ends']],
    explanation:
      'Catch terminal lazy quantifiers that can stop before consuming the text the match is intended to include.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-misleading-capturing-group': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-misleading-capturing-group']],
    explanation: 'Catch captures whose repeated contents differ from the text consumers expect the group to preserve.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-misleading-unicode-character': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-misleading-unicode-character']],
    explanation:
      'Avoid splitting multi-code-point characters in classes or quantifiers because the regex then matches different text.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-missing-g-flag': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-missing-g-flag']],
    explanation:
      'Require global patterns for matchAll() and replaceAll() because these APIs throw when the g flag is missing.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-non-standard-flag': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-non-standard-flag']],
    explanation: 'Catch nonstandard regex flags before JavaScript rejects the pattern.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-optional-assertion': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-optional-assertion']],
    explanation:
      'Reject optional assertions because bypassing them can accept input that the apparent condition excludes.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-potentially-useless-backreference': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-potentially-useless-backreference']],
    explanation: 'Catch backreferences whose capture may be absent or reset before they silently accept empty text.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-super-linear-backtracking': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-super-linear-backtracking']],
    explanation:
      'Reject certain exponential or polynomial backtracking risks without assuming a rejecting suffix; this bounds known regex resource risks rather than proving safe runtime cost.',
    kind: 'enforce',
    purposes: ['architectural-prevention'],
  },
  'regexp/no-useless-assertions': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-useless-assertions']],
    explanation: 'Reject assertions that always accept or reject so a regex does not imply checks it cannot perform.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-useless-backreference': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-useless-backreference']],
    explanation:
      'Catch backreferences that always match empty text, including composed constructor patterns that can hide the missing constraint.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-useless-dollar-replacements': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-useless-dollar-replacements']],
    explanation:
      'Catch nonexistent replacement references before replacement strings insert literal dollar expressions instead of captured text.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
  'regexp/no-zero-quantifier': {
    configuration: ['error', ...regexpRulesOptions['regexp/no-zero-quantifier']],
    explanation: 'Reject zero-maximum quantifiers because the apparently required expression can never consume input.',
    kind: 'enforce',
    purposes: ['correctness'],
  },
} satisfies RuleDecisions);
