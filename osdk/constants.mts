export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2424" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-242-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitytrainingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2424" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Training Practice" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2424 ontology for training and staff development professionals, governing curriculum plans, module registration, learner cohorts, and governance decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-training-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TrainingPlan": "planId",
  "CurriculumModule": "moduleId",
  "LearnerCohort": "cohortId",
  "GovernanceDecision": "decisionId",
  "AdvisorRecommendation": "recommendationId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-curriculum-module": {
    "objectType": "CurriculumModule",
    "primaryKey": "moduleId"
  },
  "approve-training-plan": {
    "objectType": "TrainingPlan",
    "primaryKey": "planId"
  },
  "commit-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "hold-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "activate-learner-cohort": {
    "objectType": "LearnerCohort",
    "primaryKey": "cohortId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
