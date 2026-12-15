import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TrainingPlan } from './TrainingPlan.js';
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

export namespace CurriculumModule {
  export type PropertyKeys =
    | 'createdAt'
    | 'durationHours'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRegistered'
    | 'moduleId'
    | 'moduleName'
    | 'planId'
    | 'prerequisiteIds'
    | 'registeredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentPlan: $SingleLinkAccessor<TrainingPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationHours'
     */
    readonly durationHours: $PropType['integer'] | undefined;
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
     *   display name: 'IsRegistered'
     */
    readonly isRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModuleId'
     */
    readonly moduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ModuleName'
     */
    readonly moduleName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrerequisiteIds'
     */
    readonly prerequisiteIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CurriculumModule, CurriculumModule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CurriculumModule.Props = keyof CurriculumModule.Props,
  > = $Osdk.Instance<CurriculumModule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CurriculumModule.Props = keyof CurriculumModule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CurriculumModule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CurriculumModule';
  primaryKeyApiName: 'moduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CurriculumModule.ObjectSet;
    props: CurriculumModule.Props;
    linksType: CurriculumModule.Links;
    strictProps: CurriculumModule.StrictProps;
    requiredProps: 'moduleId';
    apiName: 'CurriculumModule';
    description: 'A registered training module belonging to this practice; modules must be REGISTERED and cannot be invented.';
    displayName: 'Curriculum Module';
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
      parentPlan: $ObjectMetadata.Link<TrainingPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'moduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationHours'
       */
      durationHours: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsRegistered'
       */
      isRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleId'
       */
      moduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleName'
       */
      moduleName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrerequisiteIds'
       */
      prerequisiteIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CurriculumModule';
    status: 'ACTIVE';
    titleProperty: 'moduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const CurriculumModule = {
  type: 'object',
  apiName: 'CurriculumModule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'moduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CurriculumModule',
  },
} satisfies CurriculumModule & { internalDoNotUseMetadata: { rid: string } } as CurriculumModule;
