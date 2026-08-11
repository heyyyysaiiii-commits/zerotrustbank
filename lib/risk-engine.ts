import { AccessContext, Operation, RiskAssessment, RiskLevel, RiskSignal } from "./types";

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 70) return "CRITICAL";
  if (score >= 50) return "HIGH";
  if (score >= 30) return "MEDIUM";
  return "LOW";
}

export function detectImpossibleTravel(context: AccessContext): boolean {
  return context.impossibleTravel;
}

/**
 * Deterministic weighted risk score. Same context + operation always
 * produces the same score and signal breakdown, so the calculation
 * can be explained line by line during a viva.
 */
export function calculateRiskScore(context: AccessContext, operation: Operation): RiskAssessment {
  const signals: RiskSignal[] = [];
  let score = 0;

  const add = (delta: number, label: string, status: RiskSignal["status"], detail: string) => {
    score += delta;
    signals.push({ label, status, detail, contribution: delta });
  };

  add(0, "Identity", "pass", "Authenticated via demo credentials");

  if (context.device === "unknown") {
    add(25, "Device", "fail", "Unrecognized, unregistered device");
  } else if (context.device === "unmanaged") {
    add(12, "Device", "warn", "Unmanaged personal device");
  } else {
    add(-10, "Device", "pass", "Registered device recognized");
  }

  if (context.devicePosture === "non_compliant") {
    add(20, "Device Posture", "fail", "Device fails compliance checks");
  } else if (context.devicePosture === "outdated") {
    add(10, "Device Posture", "warn", "Device software is outdated");
  } else if (context.devicePosture === "unknown") {
    add(8, "Device Posture", "warn", "Posture could not be verified");
  } else {
    add(0, "Device Posture", "pass", "Compliant device posture");
  }

  if (context.location === "new_country") {
    add(25, "Location", "fail", `Sign-in from a new country: ${context.locationName}`);
  } else if (context.location === "new_location") {
    add(15, "Location", "warn", `New location observed: ${context.locationName}`);
  } else if (context.location === "unknown") {
    add(15, "Location", "warn", "Location could not be determined");
  } else if (context.location === "known") {
    add(0, "Location", "pass", `Known location: ${context.locationName}`);
  } else {
    add(-10, "Location", "pass", `Trusted location: ${context.locationName}`);
  }

  if (context.time === "unusual_time") {
    add(15, "Time", "warn", "Access during an unusual, high-risk time window");
  } else if (context.time === "outside_hours") {
    add(8, "Time", "warn", "Access outside normal banking hours");
  } else {
    add(0, "Time", "pass", "Normal banking hours");
  }

  if (operation.amount >= 75000) {
    add(20, "Transaction", "fail", `High-value transaction: \u20b9${operation.amount.toLocaleString("en-IN")}`);
  } else if (operation.amount >= 25000) {
    add(10, "Transaction", "warn", `Elevated transaction amount: \u20b9${operation.amount.toLocaleString("en-IN")}`);
  } else {
    add(0, "Transaction", "pass", `Standard transaction amount: \u20b9${operation.amount.toLocaleString("en-IN")}`);
  }

  if (operation.sensitivity === "CRITICAL") {
    add(15, "Operation Sensitivity", "fail", "Critical sensitivity operation requested");
  } else if (operation.sensitivity === "HIGH") {
    add(8, "Operation Sensitivity", "warn", "High sensitivity operation requested");
  } else {
    add(0, "Operation Sensitivity", "pass", `${operation.sensitivity} sensitivity operation`);
  }

  if (context.behavior === "abnormal") {
    add(25, "Behavior", "fail", "Abnormal behavior pattern detected");
  } else if (context.behavior === "unusual") {
    add(12, "Behavior", "warn", "Unusual behavior pattern observed");
  } else {
    add(-5, "Behavior", "pass", "Normal behavior pattern");
  }

  if (context.suspiciousSession) {
    add(20, "Session", "fail", "Session flagged as suspicious");
  } else {
    add(0, "Session", "pass", "Normal session");
  }

  if (detectImpossibleTravel(context)) {
    add(30, "Impossible Travel", "fail", "Sign-in locations are not physically reachable in the elapsed time");
  } else {
    add(0, "Impossible Travel", "pass", "No conflicting travel pattern");
  }

  const clamped = Math.max(0, Math.min(100, score));
  return { score: clamped, level: getRiskLevel(clamped), signals };
}
