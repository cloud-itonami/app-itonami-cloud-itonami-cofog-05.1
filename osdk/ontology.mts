import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCollectionRoute = defineObject({
  apiName: "CollectionRoute",
  displayName: "Collection Route",
  pluralDisplayName: "Collection Routes",
  description: "A planned or executed waste-collection route assigned to a robot fleet member, covering pickup zones and sorting stops.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedDurationMinutes: int(),
    isActive: bool(),
    sortingId: str(),
    dispatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteSortingRecord = defineObject({
  apiName: "WasteSortingRecord",
  displayName: "Waste Sorting Record",
  pluralDisplayName: "Waste Sorting Records",
  description: "An individual sorting event logged during route execution, capturing material category and weight.",
  primaryKeyPropertyApiName: "sortingId",
  titlePropertyApiName: "sortingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sortingId: str(),
    materialCategory: str(),
    weightKilograms: dbl(),
    contaminationLevel: dbl(),
    loggedAt: ts(),
    escalationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteDispatchOrder = defineObject({
  apiName: "RouteDispatchOrder",
  displayName: "Route Dispatch Order",
  pluralDisplayName: "Route Dispatch Orders",
  description: "A dispatch order issued by the governor to assign a robot to a collection route.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    robotId: str(),
    dispatchStatus: str(),
    issuedAt: ts(),
    requiresHumanApproval: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContaminationEscalation = defineObject({
  apiName: "ContaminationEscalation",
  displayName: "Contamination Escalation",
  pluralDisplayName: "Contamination Escalations",
  description: "An escalation event triggered when waste contamination exceeds threshold during sorting.",
  primaryKeyPropertyApiName: "escalationId",
  titlePropertyApiName: "escalationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    escalationId: str(),
    severityLevel: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing governor decisions and operational events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    recordedAt: ts(),
    governorDecision: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotFleetMember = defineObject({
  apiName: "RobotFleetMember",
  displayName: "Robot Fleet Member",
  pluralDisplayName: "Robot Fleet Members",
  description: "An autonomous waste-collection robot registered in the fleet, with operational status and capability profile.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    batteryLevelPercent: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteAssignedToRobot = defineLink({
  apiName: "routeAssignedToRobot",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotFleetMember,
    metadata: {
      apiName: "assignedRoute",
      displayName: "assignedRoute",
      pluralDisplayName: "assignedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkSortingRecordBelongsToRoute = defineLink({
  apiName: "sortingRecordBelongsToRoute",
  one: {
    object: objWasteSortingRecord,
    metadata: {
      apiName: "sortingRecords",
      displayName: "sortingRecords",
      pluralDisplayName: "sortingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "parentRoute",
      displayName: "parentRoute",
      pluralDisplayName: "parentRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sortingId",
});

export const linkDispatchOrderCoversRoute = defineLink({
  apiName: "dispatchOrderCoversRoute",
  one: {
    object: objRouteDispatchOrder,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "coveredRoute",
      displayName: "coveredRoute",
      pluralDisplayName: "coveredRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const linkEscalationTriggeredBySorting = defineLink({
  apiName: "escalationTriggeredBySorting",
  one: {
    object: objContaminationEscalation,
    metadata: {
      apiName: "escalations",
      displayName: "escalations",
      pluralDisplayName: "escalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteSortingRecord,
    metadata: {
      apiName: "triggeringSortingRecord",
      displayName: "triggeringSortingRecord",
      pluralDisplayName: "triggeringSortingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "escalationId",
});

export const linkLedgerEntryRecordsEvent = defineLink({
  apiName: "ledgerEntryRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteDispatchOrder,
    metadata: {
      apiName: "recordedEvent",
      displayName: "recordedEvent",
      pluralDisplayName: "recordedEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionLogRoutePickup = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "log-route-pickup",
  displayName: "Log Route Pickup",
  description: "Logs a route pickup event, updating route status and appending to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSortingResult = defineCreateObjectAction({
  objectType: objWasteSortingRecord,
  apiName: "log-sorting-result",
  displayName: "Log Sorting Result",
  description: "Records a waste sorting outcome including material category, weight, and contamination level.",
  status: "active",
  parameterConfiguration: {
    sortingId: reqStr(),
    materialCategory: reqStr(),
    weightKilograms: reqDbl(),
    contaminationLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleRouteDispatch = defineCreateObjectAction({
  objectType: objRouteDispatchOrder,
  apiName: "schedule-route-dispatch",
  displayName: "Schedule Route Dispatch",
  description: "Proposes a dispatch order assigning a robot to a collection route, subject to governor approval.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    robotId: reqStr(),
    dispatchStatus: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateContamination = defineCreateObjectAction({
  objectType: objContaminationEscalation,
  apiName: "escalate-contamination",
  displayName: "Escalate Contamination",
  description: "Triggers a contamination escalation when sorting detects material exceeding safety thresholds.",
  status: "active",
  parameterConfiguration: {
    escalationId: reqStr(),
    severityLevel: reqStr(),
    detectedAt: reqTs(),
    resolvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDispatchOrder = defineCreateObjectAction({
  objectType: objRouteDispatchOrder,
  apiName: "commit-dispatch-order",
  displayName: "Commit Dispatch Order",
  description: "Commits a previously proposed dispatch order after governor approval and human-approval interrupt resolution.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    robotId: reqStr(),
    dispatchStatus: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
