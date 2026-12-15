import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CurriculumModule } from './CurriculumModule.js';
import type { LearnerCohort } from './LearnerCohort.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { AdvisorRecommendation } from './AdvisorRecommendation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TrainingPlan {
  export type PropertyKeys =
    | 'cohortId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'planId'
    | 'status'
    | 'title'
    | 'totalHours'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cohort: $SingleLinkAccessor<LearnerCohort>;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly modules: CurriculumModule.ObjectSet;
    readonly recommendations: AdvisorRecommendation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CohortId'
     */
    readonly cohortId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalHours'
     */
    readonly totalHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TrainingPlan, TrainingPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrainingPlan.Props = keyof TrainingPlan.Props,
  > = $Osdk.Instance<TrainingPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrainingPlan.Props = keyof TrainingPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TrainingPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TrainingPlan';
  primaryKeyApiName: 'planId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TrainingPlan.ObjectSet;
    props: TrainingPlan.Props;
    linksType: TrainingPlan.Links;
    strictProps: TrainingPlan.StrictProps;
    requiredProps: 'planId';
    apiName: 'TrainingPlan';
    description: 'A sequenced curriculum plan for a cohort of learners, governed by prerequisite ordering and hours integrity invariants.';
    displayName: 'Training Plan';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cohort: $ObjectMetadata.Link<LearnerCohort, false>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      modules: $ObjectMetadata.Link<CurriculumModule, true>;
      recommendations: $ObjectMetadata.Link<AdvisorRecommendation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'planId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CohortId'
       */
      cohortId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalHours'
       */
      totalHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TrainingPlan';
    status: 'ACTIVE';
    titleProperty: 'planId';
    type: 'object';
    visibility: undefined;
  };
}

export const TrainingPlan = {
  type: 'object',
  apiName: 'TrainingPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'planId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TrainingPlan',
  },
} satisfies TrainingPlan & { internalDoNotUseMetadata: { rid: string } } as TrainingPlan;
