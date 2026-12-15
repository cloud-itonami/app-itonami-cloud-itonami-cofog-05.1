export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cofog-05.1" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-05-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wastecollectionrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCofog051" as const;
export const ONTOLOGY_DISPLAY_NAME = "Municipal Waste Collection Robotics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for autonomous municipal waste-collection route dispatch, sorting, and audit-ledger operations under COFOG 05.1." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/waste-collection-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionRoute": "routeId",
  "WasteSortingRecord": "sortingId",
  "RouteDispatchOrder": "dispatchId",
  "ContaminationEscalation": "escalationId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RobotFleetMember": "robotId"
} as const;
export const ACTION_BINDINGS = {
  "log-route-pickup": {
    "objectType": "CollectionRoute",
    "primaryKey": "routeId"
  },
  "log-sorting-result": {
    "objectType": "WasteSortingRecord",
    "primaryKey": "sortingId"
  },
  "schedule-route-dispatch": {
    "objectType": "RouteDispatchOrder",
    "primaryKey": "dispatchId"
  },
  "escalate-contamination": {
    "objectType": "ContaminationEscalation",
    "primaryKey": "escalationId"
  },
  "commit-dispatch-order": {
    "objectType": "RouteDispatchOrder",
    "primaryKey": "dispatchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
