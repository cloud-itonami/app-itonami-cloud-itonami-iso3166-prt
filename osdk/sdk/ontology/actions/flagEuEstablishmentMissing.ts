import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEuEstablishmentMissing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhaseId: {
      displayName: 'CurrentPhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityName: {
      displayName: 'EntityName';
      multiplicity: false;
      nullable: false;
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifNumber: {
      displayName: 'NifNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifVerified: {
      displayName: 'NifVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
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
   * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation is absent, triggering the flagship compliance issue.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly nifNumber: ActionParam.PrimitiveType<'string'>;

    readonly nifVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation is absent, triggering the flagship compliance issue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEuEstablishmentMissing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEuEstablishmentMissing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation is absent, triggering the flagship compliance issue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhaseId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} nifNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [nifVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEuEstablishmentMissing extends ActionDefinition<flagEuEstablishmentMissing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEuEstablishmentMissing';
    description: 'Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation is absent, triggering the flagship compliance issue.';
    displayName: 'Flag EU Establishment Missing';
    modifiedEntities: {
      MarketEntryRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEuEstablishmentMissing.ParamsDefinition;
    rid: 'ri.action.flag-eu-establishment-missing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-eu-establishment-missing';

    signatures: flagEuEstablishmentMissing.Signatures;
  };
  apiName: 'flagEuEstablishmentMissing';
  type: 'action';
  unsanitizedApiName: 'flag-eu-establishment-missing';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEuEstablishmentMissing: flagEuEstablishmentMissing = {
  apiName: 'flagEuEstablishmentMissing',
  type: 'action',
  unsanitizedApiName: 'flag-eu-establishment-missing',
  osdkMetadata: $osdkMetadata,
};
