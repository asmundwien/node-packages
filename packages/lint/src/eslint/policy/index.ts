export { setupWithPolicy } from '../configuration/setup.ts';

export { ruleOptions } from '../configuration/rule-options.ts';

export type {
  Adjustment,
  AdjustmentScope,
  Ignore,
  ProtectedPolicy,
  RuleAdjustments,
  SupportedRuleId,
} from '../configuration/policy-options.ts';

export type {
  ConfigDecision,
  Purpose,
  Rationale,
  RelaxationReason,
  RuleDecision,
  RuleDecisions,
} from '../materialization/index.ts';
