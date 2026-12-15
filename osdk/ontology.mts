import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2424 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTrainingPlan = defineObject({
  apiName: "TrainingPlan",
  displayName: "Training Plan",
  pluralDisplayName: "Training Plans",
  description: "A sequenced curriculum plan for a cohort of learners, governed by prerequisite ordering and hours integrity invariants.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    title: str(),
    totalHours: int(),
    status: str(),
    cohortId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCurriculumModule = defineObject({
  apiName: "CurriculumModule",
  displayName: "Curriculum Module",
  pluralDisplayName: "Curriculum Modules",
  description: "A registered training module belonging to this practice; modules must be REGISTERED and cannot be invented.",
  primaryKeyPropertyApiName: "moduleId",
  titlePropertyApiName: "moduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moduleId: str(),
    moduleName: str(),
    durationHours: int(),
    prerequisiteIds: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLearnerCohort = defineObject({
  apiName: "LearnerCohort",
  displayName: "Learner Cohort",
  pluralDisplayName: "Learner Cohorts",
  description: "A group of learners enrolled in a training plan, tracked through the intake-to-completion pipeline.",
  primaryKeyPropertyApiName: "cohortId",
  titlePropertyApiName: "cohortId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cohortId: str(),
    cohortName: str(),
    enrollmentCount: int(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the TrainingGovernor during the govern-decide-commit/hold cycle.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    requiresHumanApproval: bool(),
    decidedAt: ts(),
    approvedBy: str(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorRecommendation = defineObject({
  apiName: "AdvisorRecommendation",
  displayName: "Advisor Recommendation",
  pluralDisplayName: "Advisor Recommendations",
  description: "A recommendation produced by the TrainingAdvisor during the advise stage of the langgraph pipeline.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    suggestedModules: str(),
    confidenceScore: dbl(),
    riskFlags: str(),
    generatedAt: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing state transitions and governance events.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    occurredAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanContainsModules = defineLink({
  apiName: "planContainsModules",
  one: {
    object: objTrainingPlan,
    metadata: {
      apiName: "modules",
      displayName: "modules",
      pluralDisplayName: "modules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumModule,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCohortEnrolledInPlan = defineLink({
  apiName: "cohortEnrolledInPlan",
  one: {
    object: objLearnerCohort,
    metadata: {
      apiName: "enrolledPlans",
      displayName: "enrolledPlans",
      pluralDisplayName: "enrolledPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingPlan,
    metadata: {
      apiName: "cohort",
      displayName: "cohort",
      pluralDisplayName: "cohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cohortId",
});

export const linkPlanHasGovernanceDecision = defineLink({
  apiName: "planHasGovernanceDecision",
  one: {
    object: objTrainingPlan,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedPlan",
      displayName: "governedPlan",
      pluralDisplayName: "governedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkPlanHasAdvisorRecommendation = defineLink({
  apiName: "planHasAdvisorRecommendation",
  one: {
    object: objTrainingPlan,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorRecommendation,
    metadata: {
      apiName: "advisedPlan",
      displayName: "advisedPlan",
      pluralDisplayName: "advisedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterCurriculumModule = defineCreateObjectAction({
  objectType: objCurriculumModule,
  apiName: "register-curriculum-module",
  displayName: "Register Curriculum Module",
  description: "Registers a new module in the curriculum catalog, enforcing that the module is formally recognized and not invented.",
  status: "active",
  parameterConfiguration: {
    moduleId: reqStr(),
    moduleName: reqStr(),
    durationHours: reqInt(),
    prerequisiteIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTrainingPlan = defineCreateObjectAction({
  objectType: objTrainingPlan,
  apiName: "approve-training-plan",
  displayName: "Approve Training Plan",
  description: "Transitions a training plan from pending-approval to approved, requiring prerequisite order and hours integrity checks to pass.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    title: reqStr(),
    totalHours: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "commit-governance-decision",
  displayName: "Commit Governance Decision",
  description: "Commits a governance decision, recording it in the audit ledger and advancing the plan lifecycle.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "hold-governance-decision",
  displayName: "Hold Governance Decision",
  description: "Places a governance decision on hold pending further review or human-approval interrupt resolution.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateLearnerCohort = defineCreateObjectAction({
  objectType: objLearnerCohort,
  apiName: "activate-learner-cohort",
  displayName: "Activate Learner Cohort",
  description: "Activates a learner cohort, linking it to an approved training plan and beginning the intake pipeline.",
  status: "active",
  parameterConfiguration: {
    cohortId: reqStr(),
    cohortName: reqStr(),
    enrollmentCount: reqInt(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or governance event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
