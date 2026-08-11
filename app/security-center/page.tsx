"use client";

import { RequireRole } from "@/components/RequireRole";

const SECTIONS = [
  {
    title: "Identity Verification",
    body: "Demo authentication confirms who is connecting. A valid username and password establish identity only — they do not by themselves authorize any sensitive operation.",
  },
  {
    title: "Access Context",
    body: "Device, device posture, location, and time are evaluated on every request. The same identity can carry very different risk depending on where and how it connects.",
  },
  {
    title: "Application / Transaction Destination",
    body: "Each banking function has a sensitivity level, from viewing an account (low) to a high-value transfer (critical). The destination's sensitivity shapes how strict the policy is.",
  },
  {
    title: "Adaptive Risk",
    body: "A deterministic weighted score combines every signal into a 0–100 risk value, recalculated on each request rather than once at login.",
  },
  {
    title: "Prevent Compromise",
    body: "Suspicious sessions, non-compliant devices, and abnormal behavior can trigger isolation — limiting a session to safe, read-only actions instead of an outright allow or block.",
  },
  {
    title: "Prevent Data Loss",
    body: "Sensitive operations such as fund transfers and beneficiary changes are conditionally restricted when risk is elevated, rather than exposed by default.",
  },
  {
    title: "Policy Enforcement",
    body: "The policy engine combines risk score, role, and operation sensitivity to reach one of five outcomes: allow, step-up MFA, isolate, block, or quarantine.",
  },
  {
    title: "Session Protection",
    body: "Risk is tracked for the life of the session, not just at sign-in. A session that starts low-risk can become elevated, isolated, or quarantined as conditions change.",
  },
];

function SecurityCenter() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Security Center</h1>
        <p className="text-sm text-ink-faint">
          Zero Trust banking security prototype inspired by Zero Trust principles studied through Zscaler Zero Trust
          Cloud Security.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SECTIONS.map((s) => (
          <div key={s.title} className="border border-border rounded bg-surface p-5">
            <p className="text-sm font-semibold text-ink">{s.title}</p>
            <p className="text-sm text-ink-soft mt-1.5">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["customer", "analyst", "admin"]}>
      <SecurityCenter />
    </RequireRole>
  );
}
