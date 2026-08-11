"use client";

import { RequireRole } from "@/components/RequireRole";

const FLOW = [
  { label: "USER", tag: "" },
  { label: "IDENTITY", tag: "Who" },
  { label: "ACCESS CONTEXT", tag: "What" },
  { label: "DESTINATION", tag: "Where" },
  { label: "RISK ASSESSMENT", tag: "Risk" },
  { label: "INSPECTION / CONTROLS", tag: "Protect" },
  { label: "POLICY ENGINE", tag: "Enforce" },
  { label: "CONDITIONAL ACCESS", tag: "" },
  { label: "BANKING APPLICATION", tag: "" },
];

function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-lg font-semibold text-ink">Zero Trust Architecture</h1>
        <p className="text-sm text-ink-faint">No implicit trust. Authentication is not authorization. Access is continuously evaluated.</p>
      </div>

      <div className="border border-border rounded bg-surface p-6 max-w-md mx-auto">
        {FLOW.map((step, i) => (
          <div key={step.label}>
            <div className="border border-border rounded bg-surface-muted px-4 py-3 flex items-center justify-between">
              <span className="font-data text-sm text-ink">{step.label}</span>
              {step.tag && <span className="text-xs text-accent font-medium">{step.tag}</span>}
            </div>
            {i < FLOW.length - 1 && <div className="flex justify-center py-1 text-ink-faint">↓</div>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border rounded bg-surface p-5">
          <p className="text-sm font-semibold text-ink mb-3">Traditional Model</p>
          <div className="space-y-1 font-data text-sm text-ink-soft">
            <p>Username / password</p>
            <p className="text-ink-faint">↓</p>
            <p>VPN</p>
            <p className="text-ink-faint">↓</p>
            <p>Network</p>
            <p className="text-ink-faint">↓</p>
            <p>Application</p>
          </div>
          <p className="text-xs text-ink-faint mt-4">Establishes broad network-level connectivity once credentials are accepted.</p>
        </div>

        <div className="border border-accent/30 rounded bg-accent-soft p-5">
          <p className="text-sm font-semibold text-ink mb-3">Zero Trust Model</p>
          <div className="space-y-1 font-data text-sm text-ink-soft">
            <p>Identity</p>
            <p className="text-ink-faint">↓</p>
            <p>Context</p>
            <p className="text-ink-faint">↓</p>
            <p>Destination</p>
            <p className="text-ink-faint">↓</p>
            <p>Risk</p>
            <p className="text-ink-faint">↓</p>
            <p>Policy</p>
            <p className="text-ink-faint">↓</p>
            <p>Specific Application / Operation</p>
          </div>
          <p className="text-xs text-ink-faint mt-4">Grants access to a specific application or operation, continuously re-evaluated under current conditions.</p>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["customer", "analyst", "admin"]}>
      <ArchitecturePage />
    </RequireRole>
  );
}
