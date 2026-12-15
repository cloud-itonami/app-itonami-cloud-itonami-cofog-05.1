import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionRoute } from './CollectionRoute.js';
import type { ContaminationEscalation } from './ContaminationEscalation.js';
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

export namespace WasteSortingRecord {
  export type PropertyKeys =
    | 'contaminationLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'loggedAt'
    | 'materialCategory'
    | 'sortingId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightKilograms';

  export interface Links {
    readonly sortingRecords: CollectionRoute.ObjectSet;
    readonly triggeringSortingRecord: $SingleLinkAccessor<ContaminationEscalation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContaminationLevel'
     */
    readonly contaminationLevel: $PropType['double'] | undefined;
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
     *   display name: 'EscalationId'
     */
    readonly escalationId: $PropType['string'] | undefined;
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
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialCategory'
     */
    readonly materialCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SortingId'
     */
    readonly sortingId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'WeightKilograms'
     */
    readonly weightKilograms: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasteSortingRecord, WasteSortingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteSortingRecord.Props = keyof WasteSortingRecord.Props,
  > = $Osdk.Instance<WasteSortingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteSortingRecord.Props = keyof WasteSortingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasteSortingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasteSortingRecord';
  primaryKeyApiName: 'sortingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasteSortingRecord.ObjectSet;
    props: WasteSortingRecord.Props;
    linksType: WasteSortingRecord.Links;
    strictProps: WasteSortingRecord.StrictProps;
    requiredProps: 'sortingId';
    apiName: 'WasteSortingRecord';
    description: 'An individual sorting event logged during route execution, capturing material category and weight.';
    displayName: 'Waste Sorting Record';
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
      sortingRecords: $ObjectMetadata.Link<CollectionRoute, true>;
      triggeringSortingRecord: $ObjectMetadata.Link<ContaminationEscalation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sortingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContaminationLevel'
       */
      contaminationLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EscalationId'
       */
      escalationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialCategory'
       */
      materialCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SortingId'
       */
      sortingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WeightKilograms'
       */
      weightKilograms: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WasteSortingRecord';
    status: 'ACTIVE';
    titleProperty: 'sortingId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasteSortingRecord = {
  type: 'object',
  apiName: 'WasteSortingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sortingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasteSortingRecord',
  },
} satisfies WasteSortingRecord & { internalDoNotUseMetadata: { rid: string } } as WasteSortingRecord;
