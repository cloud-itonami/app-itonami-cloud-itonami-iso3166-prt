import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-prt under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the public-sector market-entry pipeline for a business entity seeking to operate in Portugal.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    phaseLabelPt: str(),
    phaseLabelEn: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    activatedAt: ts(),
    registryId: str(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A statutory provision or legal instrument relevant to market-entry compliance in Portugal, keyed by ISO 3166 code.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    iso3166Code: str(),
    statuteTitle: str(),
    statuteCategory: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isActive: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog for Portugal, covering dishes, crafts, festivals, and heritage.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    iso3166Code: str(),
    entryType: str(),
    entryNamePt: str(),
    entryNameEn: str(),
    summaryText: str(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity that orchestrates market-entry compliance checks, phase transitions, and statute validation for a given jurisdiction.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    iso3166Code: str(),
    governorName: str(),
    governorVersion: str(),
    isOperational: bool(),
    lastSyncAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "A registry record tracking a business entity's market-entry application and its current compliance status within the jurisdiction.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    entityName: str(),
    iso3166Code: str(),
    nifNumber: str(),
    nifVerified: bool(),
    currentPhaseId: str(),
    registeredAt: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactsSnapshot = defineObject({
  apiName: "CultureFactsSnapshot",
  displayName: "Culture Facts Snapshot",
  pluralDisplayName: "Culture Facts Snapshots",
  description: "An immutable point-in-time snapshot of the culture facts catalog, regenerated from the source-of-truth catalog file.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    iso3166Code: str(),
    snapshotTimestamp: ts(),
    entryCount: int(),
    sourceFileHash: str(),
    isDerived: bool(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorOverseesRegistry = defineLink({
  apiName: "governorOverseesRegistry",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenRegistries",
      displayName: "overseenRegistries",
      pluralDisplayName: "overseenRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRegistryTracksPhase = defineLink({
  apiName: "registryTracksPhase",
  one: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "trackedRegistries",
      displayName: "trackedRegistries",
      pluralDisplayName: "trackedRegistries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkStatuteAppliesToPhase = defineLink({
  apiName: "statuteAppliesToPhase",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "applicablePhases",
      displayName: "applicablePhases",
      pluralDisplayName: "applicablePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingStatute",
      displayName: "governingStatute",
      pluralDisplayName: "governingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkCatalogEntryBelongsToSnapshot = defineLink({
  apiName: "catalogEntryBelongsToSnapshot",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "snapshotEntries",
      displayName: "snapshotEntries",
      pluralDisplayName: "snapshotEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFactsSnapshot,
    metadata: {
      apiName: "containingSnapshot",
      displayName: "containingSnapshot",
      pluralDisplayName: "containingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const linkGovernorValidatesStatute = defineLink({
  apiName: "governorValidatesStatute",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "validatedStatutes",
      displayName: "validatedStatutes",
      pluralDisplayName: "validatedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "validatingGovernor",
      displayName: "validatingGovernor",
      pluralDisplayName: "validatingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry registry record to the next phase in the compliance pipeline, validating that the current phase is not terminal.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseCode: reqStr(),
    phaseLabelPt: reqStr(),
    phaseLabelEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyNifTaxIdentification = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "verify-nif-tax-identification",
  displayName: "Verify NIF Tax Identification",
  description: "Initiates verification of the Portuguese NIF (tax identification number) for a registered entity, updating the nifVerified flag.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    entityName: reqStr(),
    iso3166Code: reqStr(),
    nifNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegenerateCultureFactsSnapshot = defineCreateObjectAction({
  objectType: objCultureFactsSnapshot,
  apiName: "regenerate-culture-facts-snapshot",
  displayName: "Regenerate Culture Facts Snapshot",
  description: "Creates a new immutable snapshot from the culture facts catalog source-of-truth, computing the source file hash and entry count.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    iso3166Code: reqStr(),
    snapshotTimestamp: reqTs(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "sync-compliance-governor",
  displayName: "Synchronize Compliance Governor",
  description: "Triggers a full synchronization of the governor against the latest statute records and phase definitions for the jurisdiction.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    iso3166Code: reqStr(),
    governorName: reqStr(),
    governorVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEuEstablishmentMissing = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "flag-eu-establishment-missing",
  displayName: "Flag EU Establishment Missing",
  description: "Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation is absent, triggering the flagship compliance issue.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    entityName: reqStr(),
    iso3166Code: reqStr(),
    nifNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
