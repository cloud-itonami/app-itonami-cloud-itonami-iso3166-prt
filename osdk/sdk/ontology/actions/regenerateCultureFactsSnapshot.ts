import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace regenerateCultureFactsSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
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
    entryCount: {
      displayName: 'EntryCount';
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
    isDerived: {
      displayName: 'IsDerived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceFileHash: {
      displayName: 'SourceFileHash';
      multiplicity: false;
      nullable: true;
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
   * Creates a new immutable snapshot from the culture facts catalog source-of-truth, computing the source file hash and entry count.
   */
  export interface Params {
    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDerived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceFileHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new immutable snapshot from the culture facts catalog source-of-truth, computing the source file hash and entry count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: regenerateCultureFactsSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<regenerateCultureFactsSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new immutable snapshot from the culture facts catalog source-of-truth, computing the source file hash and entry count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDerived]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [sourceFileHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface regenerateCultureFactsSnapshot extends ActionDefinition<regenerateCultureFactsSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'regenerateCultureFactsSnapshot';
    description: 'Creates a new immutable snapshot from the culture facts catalog source-of-truth, computing the source file hash and entry count.';
    displayName: 'Regenerate Culture Facts Snapshot';
    modifiedEntities: {
      CultureFactsSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: regenerateCultureFactsSnapshot.ParamsDefinition;
    rid: 'ri.action.regenerate-culture-facts-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'regenerate-culture-facts-snapshot';

    signatures: regenerateCultureFactsSnapshot.Signatures;
  };
  apiName: 'regenerateCultureFactsSnapshot';
  type: 'action';
  unsanitizedApiName: 'regenerate-culture-facts-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const regenerateCultureFactsSnapshot: regenerateCultureFactsSnapshot = {
  apiName: 'regenerateCultureFactsSnapshot',
  type: 'action',
  unsanitizedApiName: 'regenerate-culture-facts-snapshot',
  osdkMetadata: $osdkMetadata,
};
