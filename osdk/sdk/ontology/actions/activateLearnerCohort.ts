import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateLearnerCohort {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cohortId: {
      displayName: 'CohortId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cohortName: {
      displayName: 'CohortName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    enrollmentCount: {
      displayName: 'EnrollmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates a learner cohort, linking it to an approved training plan and beginning the intake pipeline.
   */
  export interface Params {
    readonly cohortId: ActionParam.PrimitiveType<'string'>;

    readonly cohortName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enrollmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a learner cohort, linking it to an approved training plan and beginning the intake pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateLearnerCohort.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateLearnerCohort.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a learner cohort, linking it to an approved training plan and beginning the intake pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cohortId
 * @param {ActionParam.PrimitiveType<"string">} cohortName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endDate]
 * @param {ActionParam.PrimitiveType<"integer">} enrollmentCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateLearnerCohort extends ActionDefinition<activateLearnerCohort.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateLearnerCohort';
    description: 'Activates a learner cohort, linking it to an approved training plan and beginning the intake pipeline.';
    displayName: 'Activate Learner Cohort';
    modifiedEntities: {
      LearnerCohort: {
        created: true;
        modified: false;
      };
    };
    parameters: activateLearnerCohort.ParamsDefinition;
    rid: 'ri.action.activate-learner-cohort';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-learner-cohort';

    signatures: activateLearnerCohort.Signatures;
  };
  apiName: 'activateLearnerCohort';
  type: 'action';
  unsanitizedApiName: 'activate-learner-cohort';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateLearnerCohort: activateLearnerCohort = {
  apiName: 'activateLearnerCohort',
  type: 'action',
  unsanitizedApiName: 'activate-learner-cohort',
  osdkMetadata: $osdkMetadata,
};
