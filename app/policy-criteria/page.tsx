"use client";

import { RequireRole } from "@/components/RequireRole";

const CRITERIA = [
  { category: "Identity", items: ["Authenticated", "Role", "Account status"] },
  { category: "Device", items: ["Registered", "Managed", "Compliant posture"] },
  { category: "Location", items: ["Trusted", "Known", "New location", "Unknown", "New country"] },
  { category: "Time", items: ["Normal hours", "Unusual time"] },
  { category: "Transaction", items: ["Amount", "Sensitivity", "Operation type"] },
  { category: "Behavior", items: ["Normal", "Unusual", "Abnormal"] },
  { category: "Risk", items: ["Low (0–29)", "Medium (30–49)", "High (50–69)", "Critical (70–100)"] },
];

const WEIGHTS = [
  { signal: "Unknown device", weight: "+25" },
  { signal: "Non-compliant device posture", weight: "+20" },
  { signal: "New location", weight: "+15" },
  { signal: "New country", weight: "+25" },
  { signal: "Unusual time", weight: "+15" },
  { signal: "Abnormal behavior", weight: "+25" },
  { signal: "High-value transaction (≥ ₹75,000)", weight: "+20" },
  { signal: "Critical operation sensitivity", weight: "+15" },
  { signal: "Suspicious session", weight: "+20" },
  { signal: "Impossible travel", weight: "+30" },
  { signal: "Registered device", weight: "−10" },
  { signal: "Trusted location", weight: "−10" },
  { signal: "Normal behavior", weight: "−5" },
];

function PolicyCriteriaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Policy Criteria</h1>
        <p className="text-sm text-ink-faint">The final decision is based on the combination of these conditions, not identity alone.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CRITERIA.map((c) => (
          <div key={c.category} className="border border-border rounded bg-surface p-5">
            <p className="text-sm font-semibold text-ink mb-2">{c.category}</p>
            <ul className="text-sm text-ink-soft space-y-1">
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border border-border rounded bg-surface">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-sm font-medium text-ink">Risk Score Weights</p>
          <p className="text-xs text-ink-faint mt-0.5">Base score is 0. Weights are additive and the result is clamped to 0–100.</p>
        </div>
        <div className="divide-y divide-border">
          {WEIGHTS.map((w) => (
            <div key={w.signal} className="flex items-center justify-between px-5 py-2 text-sm">
              <span className="text-ink-soft">{w.signal}</span>
              <span className="font-data text-ink">{w.weight}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["customer", "analyst", "admin"]}>
      <PolicyCriteriaPage />
    </RequireRole>
  );
}
