import { PolicyDecision, RiskLevel, SessionState } from "./types";

export function riskLevelClasses(level: RiskLevel): string {
  switch (level) {
    case "LOW":
      return "text-allow bg-allow-bg";
    case "MEDIUM":
      return "text-warn bg-warn-bg";
    case "HIGH":
      return "text-elevated bg-elevated-bg";
    case "CRITICAL":
      return "text-block bg-block-bg";
  }
}

export function decisionClasses(decision: PolicyDecision): string {
  switch (decision) {
    case "ALLOW":
      return "text-allow bg-allow-bg";
    case "STEP_UP_MFA":
      return "text-warn bg-warn-bg";
    case "ISOLATE":
      return "text-elevated bg-elevated-bg";
    case "BLOCK":
    case "QUARANTINE":
      return "text-block bg-block-bg";
  }
}

export function decisionLabel(decision: PolicyDecision): string {
  switch (decision) {
    case "STEP_UP_MFA":
      return "STEP-UP MFA";
    default:
      return decision;
  }
}

export function sessionStateClasses(state: SessionState): string {
  switch (state) {
    case "normal":
      return "text-allow bg-allow-bg";
    case "elevated":
      return "text-warn bg-warn-bg";
    case "isolated":
      return "text-elevated bg-elevated-bg";
    case "quarantined":
      return "text-block bg-block-bg";
  }
}

export function sessionStateLabel(state: SessionState): string {
  switch (state) {
    case "normal":
      return "Normal";
    case "elevated":
      return "Elevated Risk";
    case "isolated":
      return "Isolated";
    case "quarantined":
      return "Quarantined";
  }
}
