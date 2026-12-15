export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-prt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.portugalmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Prt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Portuguese Market-Entry & Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Portugal's public-sector market-entry, statute compliance, and regional-culture catalog governance under ISO 3166 PRT." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/portugal-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryPhase": "phaseId",
  "StatuteRecord": "statuteId",
  "CultureCatalogEntry": "catalogEntryId",
  "ComplianceGovernor": "governorId",
  "MarketEntryRegistry": "registryId",
  "CultureFactsSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "verify-nif-tax-identification": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "registryId"
  },
  "regenerate-culture-facts-snapshot": {
    "objectType": "CultureFactsSnapshot",
    "primaryKey": "snapshotId"
  },
  "sync-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "flag-eu-establishment-missing": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
