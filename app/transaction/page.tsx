"use client";

import { useState } from "react";
import { RequireRole } from "@/components/RequireRole";
import { RiskExplanation } from "@/components/RiskExplanation";
import { EventTimeline } from "@/components/EventTimeline";
import { MfaModal } from "@/components/MfaModal";
import { useSession } from "@/lib/session-context";
import { calculateRiskScore } from "@/lib/risk-engine";
import { evaluatePolicy } from "@/lib/policy-engine";
import { DEMO_SCENARIOS, OPERATION_SENSITIVITY, OTHER_CUSTOMERS } from "@/lib/demo-data";
import { AccessContext, Operation, PolicyResult, RiskAssessment } from "@/lib/types";

const OPERATION_TYPES = Object.keys(OPERATION_SENSITIVITY).filter((t) =>
  ["Fund Transfer", "Add Beneficiary", "High-Value Transfer", "Security Settings"].includes(t)
);

function TransactionScreen() {
  const { user, addAuditEvent } = useSession();
  const [context, setContext] = useState<AccessContext>({
    device: "registered",
    devicePosture: "compliant",
    location: "trusted",
    locationName: "Visakhapatnam, India",
    time: "normal_hours",
    behavior: "normal",
    suspiciousSession: false,
    impossibleTravel: false,
  });
  const [operation, setOperation] = useState<Operation>({
    type: "Fund Transfer",
    amount: 2000,
    recipient: OTHER_CUSTOMERS[0],
    sensitivity: "HIGH",
  });

  const [assessment, setAssessment] = useState<RiskAssessment | null>(null);
  const [policy, setPolicy] = useState<PolicyResult | null>(null);
  const [showMfa, setShowMfa] = useState(false);
  const [outcome, setOutcome] = useState<"ALLOWED" | "MFA_PENDING" | "MFA_FAILED_HOLD" | null>(null);
  const [evalTime, setEvalTime] = useState("");

  if (!user) return null;

  const applyScenario = (name: string) => {
    const scenario = DEMO_SCENARIOS.find((s) => s.name === name);
    if (!scenario) return;
    setContext(scenario.context);
    setOperation(scenario.operation);
    setAssessment(null);
    setPolicy(null);
    setOutcome(null);
  };

  const evaluate = () => {
    const result = calculateRiskScore(context, operation);
    const decision = evaluatePolicy(result, context, operation);
    setAssessment(result);
    setPolicy(decision);
    setEvalTime(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
    setOutcome(decision.decision === "STEP_UP_MFA" ? "MFA_PENDING" : null);

    addAuditEvent({
      operation: operation.type,
      amount: operation.amount,
      device: context.device,
      location: context.locationName,
      riskScore: result.score,
      riskLevel: result.level,
      decision: decision.decision,
      reason: decision.reason,
    });

    if (decision.decision === "STEP_UP_MFA") setShowMfa(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Transaction Center</h1>
        <p className="text-sm text-ink-faint">Every sensitive operation is evaluated by the risk and policy engine before it proceeds.</p>
      </div>

      <div className="border border-border rounded bg-surface p-5">
        <p className="text-xs uppercase tracking-wide text-ink-faint mb-2">Demo Scenarios</p>
        <div className="flex flex-wrap gap-2">
          {DEMO_SCENARIOS.map((s) => (
            <button
              key={s.name}
              onClick={() => applyScenario(s.name)}
              className="text-xs border border-border rounded px-3 py-1.5 text-ink-soft hover:border-accent hover:text-accent"
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-border rounded bg-surface p-5 space-y-4">
          <p className="text-sm font-medium text-ink">Request Details</p>

          <Field label="Transaction Type">
            <select
              value={operation.type}
              onChange={(e) =>
                setOperation({ ...operation, type: e.target.value, sensitivity: OPERATION_SENSITIVITY[e.target.value] as Operation["sensitivity"] })
              }
              className="w-full border border-border rounded px-3 py-2 text-sm"
            >
              {OPERATION_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>

          <Field label="Amount (₹)">
            <input
              type="number"
              value={operation.amount}
              onChange={(e) => setOperation({ ...operation, amount: Number(e.target.value) })}
              className="w-full border border-border rounded px-3 py-2 text-sm font-data"
            />
          </Field>

          <Field label="Recipient">
            <select
              value={operation.recipient}
              onChange={(e) => setOperation({ ...operation, recipient: e.target.value })}
              className="w-full border border-border rounded px-3 py-2 text-sm"
            >
              {OTHER_CUSTOMERS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
              <option value="Unknown Beneficiary">Unknown Beneficiary</option>
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Device">
              <select value={context.device} onChange={(e) => setContext({ ...context, device: e.target.value as AccessContext["device"] })} className="w-full border border-border rounded px-3 py-2 text-sm">
                <option value="registered">Registered</option>
                <option value="unmanaged">Unmanaged</option>
                <option value="unknown">Unknown</option>
              </select>
            </Field>
            <Field label="Device Posture">
              <select value={context.devicePosture} onChange={(e) => setContext({ ...context, devicePosture: e.target.value as AccessContext["devicePosture"] })} className="w-full border border-border rounded px-3 py-2 text-sm">
                <option value="compliant">Compliant</option>
                <option value="outdated">Outdated</option>
                <option value="non_compliant">Non-compliant</option>
                <option value="unknown">Unknown</option>
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Location">
              <select value={context.location} onChange={(e) => setContext({ ...context, location: e.target.value as AccessContext["location"] })} className="w-full border border-border rounded px-3 py-2 text-sm">
                <option value="trusted">Trusted</option>
                <option value="known">Known</option>
                <option value="new_location">New location</option>
                <option value="new_country">New country</option>
                <option value="unknown">Unknown</option>
              </select>
            </Field>
            <Field label="Location Name">
              <input value={context.locationName} onChange={(e) => setContext({ ...context, locationName: e.target.value })} className="w-full border border-border rounded px-3 py-2 text-sm" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Time">
              <select value={context.time} onChange={(e) => setContext({ ...context, time: e.target.value as AccessContext["time"] })} className="w-full border border-border rounded px-3 py-2 text-sm">
                <option value="normal_hours">Normal hours</option>
                <option value="outside_hours">Outside hours</option>
                <option value="unusual_time">Unusual time</option>
              </select>
            </Field>
            <Field label="Behavior Scenario">
              <select value={context.behavior} onChange={(e) => setContext({ ...context, behavior: e.target.value as AccessContext["behavior"] })} className="w-full border border-border rounded px-3 py-2 text-sm">
                <option value="normal">Normal</option>
                <option value="unusual">Unusual</option>
                <option value="abnormal">Abnormal</option>
              </select>
            </Field>
          </div>

          <Field label="Session Context">
            <div className="flex gap-4 text-sm text-ink-soft pt-1">
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={context.suspiciousSession} onChange={(e) => setContext({ ...context, suspiciousSession: e.target.checked })} />
                Suspicious session
              </label>
              <label className="flex items-center gap-1.5">
                <input type="checkbox" checked={context.impossibleTravel} onChange={(e) => setContext({ ...context, impossibleTravel: e.target.checked })} />
                Impossible travel
              </label>
            </div>
          </Field>

          <button onClick={evaluate} className="w-full bg-accent text-white text-sm font-medium rounded py-2.5 hover:opacity-90">
            Evaluate &amp; Submit Request
          </button>
        </div>

        <div className="space-y-4">
          {assessment && policy ? (
            <>
              <RiskExplanation assessment={assessment} policy={policy} />
              <OutcomePanel decision={policy.decision} outcome={outcome} />
              <EventTimeline time={evalTime} />
            </>
          ) : (
            <div className="border border-border rounded bg-surface p-8 text-center text-sm text-ink-faint">
              Select a scenario or fill in the request details, then evaluate to see the risk assessment and policy decision.
            </div>
          )}
        </div>
      </div>

      {showMfa && (
        <MfaModal
          onVerified={() => {
            setShowMfa(false);
            setOutcome("ALLOWED");
          }}
          onCancel={() => {
            setShowMfa(false);
            setOutcome("MFA_FAILED_HOLD");
          }}
        />
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-ink-faint mb-1">{label}</label>
      {children}
    </div>
  );
}

function OutcomePanel({
  decision,
  outcome,
}: {
  decision: PolicyResult["decision"];
  outcome: "ALLOWED" | "MFA_PENDING" | "MFA_FAILED_HOLD" | null;
}) {
  if (decision === "ALLOW" || outcome === "ALLOWED") {
    return (
      <div className="border border-allow/30 bg-allow-bg rounded p-4 text-sm text-allow">
        Request approved. The operation would proceed in a live environment.
      </div>
    );
  }
  if (decision === "STEP_UP_MFA" && outcome === "MFA_PENDING") {
    return <div className="border border-warn/30 bg-warn-bg rounded p-4 text-sm text-warn">Waiting for step-up verification…</div>;
  }
  if (decision === "STEP_UP_MFA" && outcome === "MFA_FAILED_HOLD") {
    return (
      <div className="border border-warn/30 bg-warn-bg rounded p-4 text-sm text-warn">
        Verification was not completed. The operation is on hold.
      </div>
    );
  }
  if (decision === "ISOLATE") {
    return (
      <div className="border border-elevated/30 bg-elevated-bg rounded p-4 text-sm text-elevated">
        <p className="font-semibold">Session Isolated</p>
        <p className="mt-1">
          The request is authenticated but the current risk/context does not satisfy normal access conditions. Only
          safe actions are available: view security status, contact support, view account summary.
        </p>
      </div>
    );
  }
  if (decision === "QUARANTINE") {
    return (
      <div className="border border-block/30 bg-block-bg rounded p-4 text-sm text-block">
        <p className="font-semibold">Session Quarantined</p>
        <p className="mt-1">Sensitive operations are blocked. Safe account viewing remains available. Security review required.</p>
      </div>
    );
  }
  if (decision === "BLOCK") {
    return (
      <div className="border border-block/30 bg-block-bg rounded p-4 text-sm text-block">
        <p className="font-semibold">Request Blocked</p>
        <p className="mt-1">The operation was not permitted under current policy criteria.</p>
      </div>
    );
  }
  return null;
}

export default function Page() {
  return (
    <RequireRole roles={["customer"]}>
      <TransactionScreen />
    </RequireRole>
  );
}
