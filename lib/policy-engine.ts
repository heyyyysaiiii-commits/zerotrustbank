import { AccessContext, Operation, PolicyResult, RiskAssessment } from "./types";

/**
 * Combines the risk score with operation sensitivity and raw context
 * signals to reach a conditional access decision. Risk level alone
 * does not decide the outcome - a sensitive operation is held to a
 * stricter bar than a routine one at the same score.
 */
export function evaluatePolicy(
  assessment: RiskAssessment,
  context: AccessContext,
  operation: Operation
): PolicyResult {
  const { score, level } = assessment;

  const repeatedCriticalSignals =
    context.impossibleTravel && context.suspiciousSession && context.behavior === "abnormal";

  if (repeatedCriticalSignals && level === "CRITICAL") {
    return {
      decision: "QUARANTINE",
      reason:
        "Multiple critical indicators together - impossible travel, a suspicious session, and abnormal behavior - triggered an automatic session quarantine.",
    };
  }

  if (level === "CRITICAL") {
    return {
      decision: "BLOCK",
      reason: getReason(context, operation, "The combined risk score exceeds the threshold for a critical operation."),
    };
  }

  if (level === "HIGH") {
    if (operation.sensitivity === "CRITICAL" || operation.sensitivity === "HIGH") {
      return {
        decision: "ISOLATE",
        reason:
          "Risk is high for a sensitive operation. The session is authenticated but is limited to safe, read-only actions until risk decreases.",
      };
    }
    return {
      decision: "STEP_UP_MFA",
      reason: "Risk is high enough that identity alone is not sufficient; additional verification is required.",
    };
  }

  if (level === "MEDIUM") {
    return {
      decision: "STEP_UP_MFA",
      reason: "Risk signals are moderate. Step-up verification confirms the request is genuinely from the account holder.",
    };
  }

  if (score < 15 && operation.sensitivity === "CRITICAL") {
    return {
      decision: "STEP_UP_MFA",
      reason: "Even with low risk, critical operations always require step-up verification as a baseline control.",
    };
  }

  return {
    decision: "ALLOW",
    reason: "Identity, device, location, time, and behavior all fall within expected, low-risk parameters.",
  };
}

function getReason(context: AccessContext, operation: Operation, fallback: string): string {
  const parts: string[] = [];
  if (context.device === "unknown") parts.push("an unrecognized device");
  if (context.devicePosture === "non_compliant") parts.push("a non-compliant device posture");
  if (context.location === "new_country") parts.push(`a new country (${context.locationName})`);
  if (context.time === "unusual_time") parts.push("an unusual access time");
  if (context.behavior === "abnormal") parts.push("abnormal behavior");
  if (context.impossibleTravel) parts.push("an impossible-travel pattern");
  if (operation.amount >= 75000) parts.push("a high-value transaction");

  if (parts.length === 0) return fallback;
  const opLabel = operation.sensitivity === "CRITICAL" ? "Critical" : "Sensitive";
  return `${opLabel} operation requested from ${parts.join(", ")}.`;
}
