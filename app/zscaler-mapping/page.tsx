"use client";

import { RequireRole } from "@/components/RequireRole";

const MAPPING = [
  { element: "Element 1", question: "Who is connecting?", mapped: "Customer identity and role, established through demo authentication." },
  { element: "Element 2", question: "What is the access context?", mapped: "Device, device posture, location, time, and session state." },
  { element: "Element 3", question: "Where is the connection going?", mapped: "The specific banking application or sensitive operation being requested." },
  { element: "Element 4", question: "Assess risk", mapped: "A dynamic, deterministic risk score computed from every signal above." },
  { element: "Element 5", question: "Prevent compromise", mapped: "Suspicious-session detection, session isolation, and conditional access limits." },
  { element: "Element 6", question: "Prevent data loss", mapped: "Transaction and sensitive-operation controls that restrict exposure under risk." },
  { element: "Element 7", question: "Enforce policy", mapped: "Allow / step-up MFA / isolate / block / quarantine, decided by the policy engine." },
];

function ZscalerMapping() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Zscaler Concept Mapping</h1>
        <p className="text-sm text-ink-faint">
          This prototype is inspired by Zero Trust concepts studied through Zscaler Zero Trust Cloud Security material.
          It is not Zscaler software and implements no Zscaler product feature.
        </p>
      </div>

      <div className="border border-border rounded bg-surface divide-y divide-border">
        {MAPPING.map((m) => (
          <div key={m.element} className="px-5 py-4 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6">
            <span className="font-data text-xs text-accent w-20 shrink-0 pt-0.5">{m.element}</span>
            <div>
              <p className="text-sm font-medium text-ink">{m.question}</p>
              <p className="text-sm text-ink-soft mt-0.5">{m.mapped}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-border rounded bg-surface-sunken p-5 text-sm text-ink-soft">
        <p className="font-medium text-ink mb-1">Concept demonstrated vs. actual Zscaler product</p>
        <p>
          Every control here — risk scoring, isolation, quarantine — is a simplified, deterministic simulation built for
          this case study. Zscaler&apos;s Zero Trust Exchange is a commercial cloud security platform with real traffic
          inspection, threat intelligence, and enterprise-scale policy enforcement that this prototype does not
          implement or claim to replicate.
        </p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["customer", "analyst", "admin"]}>
      <ZscalerMapping />
    </RequireRole>
  );
}
