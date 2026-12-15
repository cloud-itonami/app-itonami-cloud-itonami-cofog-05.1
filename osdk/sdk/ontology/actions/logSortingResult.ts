import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSortingResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contaminationLevel: {
      displayName: 'ContaminationLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    escalationId: {
      displayName: 'EscalationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sortingId: {
      displayName: 'SortingId';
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
    weightKilograms: {
      displayName: 'WeightKilograms';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records a waste sorting outcome including material category, weight, and contamination level.
   */
  export interface Params {
    readonly contaminationLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly sortingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKilograms: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a waste sorting outcome including material category, weight, and contamination level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSortingResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSortingResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a waste sorting outcome including material category, weight, and contamination level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} contaminationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [escalationId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"string">} sortingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKilograms
 */
export interface logSortingResult extends ActionDefinition<logSortingResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSortingResult';
    description: 'Records a waste sorting outcome including material category, weight, and contamination level.';
    displayName: 'Log Sorting Result';
    modifiedEntities: {
      WasteSortingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSortingResult.ParamsDefinition;
    rid: 'ri.action.log-sorting-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sorting-result';

    signatures: logSortingResult.Signatures;
  };
  apiName: 'logSortingResult';
  type: 'action';
  unsanitizedApiName: 'log-sorting-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSortingResult: logSortingResult = {
  apiName: 'logSortingResult',
  type: 'action',
  unsanitizedApiName: 'log-sorting-result',
  osdkMetadata: $osdkMetadata,
};
