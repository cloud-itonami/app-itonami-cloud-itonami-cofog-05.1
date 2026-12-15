import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRouteDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchStatus: {
      displayName: 'DispatchStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Proposes a dispatch order assigning a robot to a collection route, subject to governor approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a dispatch order assigning a robot to a collection route, subject to governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRouteDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRouteDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a dispatch order assigning a robot to a collection route, subject to governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"string">} dispatchStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRouteDispatch extends ActionDefinition<scheduleRouteDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRouteDispatch';
    description: 'Proposes a dispatch order assigning a robot to a collection route, subject to governor approval.';
    displayName: 'Schedule Route Dispatch';
    modifiedEntities: {
      RouteDispatchOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRouteDispatch.ParamsDefinition;
    rid: 'ri.action.schedule-route-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-route-dispatch';

    signatures: scheduleRouteDispatch.Signatures;
  };
  apiName: 'scheduleRouteDispatch';
  type: 'action';
  unsanitizedApiName: 'schedule-route-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRouteDispatch: scheduleRouteDispatch = {
  apiName: 'scheduleRouteDispatch',
  type: 'action',
  unsanitizedApiName: 'schedule-route-dispatch',
  osdkMetadata: $osdkMetadata,
};
