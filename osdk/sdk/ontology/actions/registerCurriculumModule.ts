import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCurriculumModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationHours: {
      displayName: 'DurationHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isRegistered: {
      displayName: 'IsRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    moduleId: {
      displayName: 'ModuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moduleName: {
      displayName: 'ModuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    prerequisiteIds: {
      displayName: 'PrerequisiteIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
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
   * Registers a new module in the curriculum catalog, enforcing that the module is formally recognized and not invented.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationHours: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly moduleId: ActionParam.PrimitiveType<'string'>;

    readonly moduleName: ActionParam.PrimitiveType<'string'>;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly prerequisiteIds: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new module in the curriculum catalog, enforcing that the module is formally recognized and not invented.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCurriculumModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCurriculumModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new module in the curriculum catalog, enforcing that the module is formally recognized and not invented.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationHours
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegistered]
 * @param {ActionParam.PrimitiveType<"string">} moduleId
 * @param {ActionParam.PrimitiveType<"string">} moduleName
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} prerequisiteIds
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCurriculumModule extends ActionDefinition<registerCurriculumModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCurriculumModule';
    description: 'Registers a new module in the curriculum catalog, enforcing that the module is formally recognized and not invented.';
    displayName: 'Register Curriculum Module';
    modifiedEntities: {
      CurriculumModule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCurriculumModule.ParamsDefinition;
    rid: 'ri.action.register-curriculum-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-curriculum-module';

    signatures: registerCurriculumModule.Signatures;
  };
  apiName: 'registerCurriculumModule';
  type: 'action';
  unsanitizedApiName: 'register-curriculum-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCurriculumModule: registerCurriculumModule = {
  apiName: 'registerCurriculumModule',
  type: 'action',
  unsanitizedApiName: 'register-curriculum-module',
  osdkMetadata: $osdkMetadata,
};
