export type Role = "customer" | "analyst" | "admin";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type PolicyDecision =
  | "ALLOW"
  | "STEP_UP_MFA"
  | "ISOLATE"
  | "BLOCK"
  | "QUARANTINE";

export type DevicePosture = "compliant" | "outdated" | "non_compliant" | "unknown";

export type DeviceTrust = "registered" | "unmanaged" | "unknown";

export type LocationTrust = "trusted" | "known" | "new_location" | "new_country" | "unknown";

export type TimeContext = "normal_hours" | "outside_hours" | "unusual_time";

export type Behavior = "normal" | "unusual" | "abnormal";

export type SessionState = "normal" | "elevated" | "isolated" | "quarantined";

export type OperationSensitivity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: Role;
  accountId?: string;
  registeredDevice?: string;
  trustedLocation?: string;
}

export interface AccessContext {
  device: DeviceTrust;
  devicePosture: DevicePosture;
  location: LocationTrust;
  locationName: string;
  time: TimeContext;
  behavior: Behavior;
  suspiciousSession: boolean;
  impossibleTravel: boolean;
}

export interface Operation {
  type: string;
  amount: number;
  recipient?: string;
  sensitivity: OperationSensitivity;
}

export interface RiskSignal {
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  contribution: number;
}

export interface RiskAssessment {
  score: number;
  level: RiskLevel;
  signals: RiskSignal[];
}

export interface PolicyResult {
  decision: PolicyDecision;
  reason: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  user: string;
  role: Role;
  operation: string;
  amount: number;
  device: DeviceTrust;
  location: string;
  riskScore: number;
  riskLevel: RiskLevel;
  decision: PolicyDecision;
  reason: string;
}

export interface ScenarioRequest {
  name: string;
  context: AccessContext;
  operation: Operation;
}
