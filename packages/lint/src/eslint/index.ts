export { setup } from './configuration/setup.ts';

export { ruleOptions } from './configuration/rule-options.ts';

export type { Architecture, ArchitectureLayer, NativePermission } from './configuration/architecture-config.ts';

export type {
  ConfigDecision,
  Purpose,
  Rationale,
  RelaxationReason,
  RuleAdjustments,
  RuleDecision,
  RuleDecisions,
  SupportedRuleId,
} from './configuration/materialize-rules.ts';

export type { Adjustment, AdjustmentScope, Ignore, SetupOptions } from './configuration/setup-options.ts';
