"use client";

import { useState } from "react";
import { RequireRole } from "@/components/RequireRole";
import { StatusPill } from "@/components/StatusPill";
import { useSession } from "@/lib/session-context";
import { decisionClasses, decisionLabel, riskLevelClasses } from "@/lib/ui";
import { PolicyDecision } from "@/lib/types";

const FILTERS: { label: string; value: PolicyDecision | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Allowed", value: "ALLOW" },
  { label: "Step-Up MFA", value: "STEP_UP_MFA" },
  { label: "Isolated", value: "ISOLATE" },
  { label: "Blocked", value: "BLOCK" },
  { label: "Quarantined", value: "QUARANTINE" },
];

function AuditLogView() {
  const { auditLog } = useSession();
  const [filter, setFilter] = useState<PolicyDecision | "ALL">("ALL");

  const rows = filter === "ALL" ? auditLog : auditLog.filter((e) => e.decision === filter);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-ink">Audit Log</h1>
        <p className="text-sm text-ink-faint">Every policy evaluation recorded during this session.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-xs rounded px-3 py-1.5 border ${
              filter === f.value ? "border-accent text-accent bg-accent-soft" : "border-border text-ink-soft hover:border-border-strong"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="border border-border rounded bg-surface overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-ink-faint text-center py-10">No events recorded yet. Submit a transaction to generate audit events.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-faint border-b border-border">
                <th className="px-4 py-2.5 font-medium">Time</th>
                <th className="px-4 py-2.5 font-medium">User</th>
                <th className="px-4 py-2.5 font-medium">Operation</th>
                <th className="px-4 py-2.5 font-medium">Amount</th>
                <th className="px-4 py-2.5 font-medium">Device</th>
                <th className="px-4 py-2.5 font-medium">Location</th>
                <th className="px-4 py-2.5 font-medium">Risk</th>
                <th className="px-4 py-2.5 font-medium">Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((e) => (
                <tr key={e.id}>
                  <td className="px-4 py-3 font-data text-xs text-ink-faint whitespace-nowrap">{e.timestamp}</td>
                  <td className="px-4 py-3 text-ink">{e.user}</td>
                  <td className="px-4 py-3 text-ink-soft">{e.operation}</td>
                  <td className="px-4 py-3 font-data text-ink-soft">₹{e.amount.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3 text-ink-soft">{e.device}</td>
                  <td className="px-4 py-3 text-ink-soft">{e.location}</td>
                  <td className="px-4 py-3">
                    <StatusPill label={`${e.riskScore} · ${e.riskLevel}`} className={riskLevelClasses(e.riskLevel)} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill label={decisionLabel(e.decision)} className={decisionClasses(e.decision)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["analyst", "admin"]}>
      <AuditLogView />
    </RequireRole>
  );
}
