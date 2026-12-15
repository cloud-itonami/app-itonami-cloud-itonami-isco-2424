import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTrainingPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cohortId: {
      displayName: 'CohortId';
      multiplicity: false;
      nullable: true;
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
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalHours: {
      displayName: 'TotalHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transitions a training plan from pending-approval to approved, requiring prerequisite order and hours integrity checks to pass.
   */
  export interface Params {
    readonly cohortId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly totalHours: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a training plan from pending-approval to approved, requiring prerequisite order and hours integrity checks to pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTrainingPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTrainingPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a training plan from pending-approval to approved, requiring prerequisite order and hours integrity checks to pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cohortId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"integer">} totalHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTrainingPlan extends ActionDefinition<approveTrainingPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTrainingPlan';
    description: 'Transitions a training plan from pending-approval to approved, requiring prerequisite order and hours integrity checks to pass.';
    displayName: 'Approve Training Plan';
    modifiedEntities: {
      TrainingPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTrainingPlan.ParamsDefinition;
    rid: 'ri.action.approve-training-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-training-plan';

    signatures: approveTrainingPlan.Signatures;
  };
  apiName: 'approveTrainingPlan';
  type: 'action';
  unsanitizedApiName: 'approve-training-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTrainingPlan: approveTrainingPlan = {
  apiName: 'approveTrainingPlan',
  type: 'action',
  unsanitizedApiName: 'approve-training-plan',
  osdkMetadata: $osdkMetadata,
};
