"use client";

import { useState } from "react";
import Link from "next/link";
import { RequireRole } from "@/components/RequireRole";
import { StatusPill } from "@/components/StatusPill";
import { useSession } from "@/lib/session-context";
import { decisionClasses, decisionLabel, riskLevelClasses } from "@/lib/ui";
import { AuditEvent } from "@/lib/types";

function AnalystDashboard() {
  const { auditLog } = useSession();
  const [expanded, setExpanded] = useState<string | null>(null);

  const suspicious = auditLog.filter((e) => e.decision !== "ALLOW");
  const blocked = auditLog.filter((e) => e.decision === "BLOCK" || e.decision === "QUARANTINE");
  const impossibleTravel = auditLog.filter((e) => e.reason.toLowerCase().includes("impossible travel") || e.reason.toLowerCase().includes("travel"));

  const stats = [
    { label: "Active Sessions", value: 1 },
    { label: "Risk Events", value: auditLog.length },
    { label: "Step-Up MFA Requests", value: auditLog.filter((e) => e.decision === "STEP_UP_MFA").length },
    { label: "Blocked Operations", value: auditLog.filter((e) => e.decision === "BLOCK").length },
    { label: "Quarantined Sessions", value: auditLog.filter((e) => e.decision === "QUARANTINE").length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-ink">Security Dashboard</h1>
          <p className="text-sm text-ink-faint">Risk overview for the demonstration session.</p>
        </div>
        <Link href="/audit" className="text-sm text-accent hover:underline">Open full audit log →</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="border border-border rounded bg-surface p-4">
            <p className="text-xs text-ink-faint">{s.label}</p>
            <p className="font-data text-2xl font-semibold text-ink mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <EventGroup title="Recent Risk Events" events={auditLog.slice(0, 8)} expanded={expanded} setExpanded={setExpanded} empty="No risk events recorded yet in this session." />
      <EventGroup title="Suspicious Transactions" events={suspicious} expanded={expanded} setExpanded={setExpanded} empty="No suspicious transactions recorded." />
      <EventGroup title="Impossible Travel Events" events={impossibleTravel} expanded={expanded} setExpanded={setExpanded} empty="No impossible-travel patterns detected." />
      <EventGroup title="Blocked / Quarantined Sessions" events={blocked} expanded={expanded} setExpanded={setExpanded} empty="No blocked or quarantined sessions." />
    </div>
  );
}

function EventGroup({
  title,
  events,
  expanded,
  setExpanded,
  empty,
}: {
  title: string;
  events: AuditEvent[];
  expanded: string | null;
  setExpanded: (id: string | null) => void;
  empty: string;
}) {
  return (
    <div className="border border-border rounded bg-surface">
      <div className="px-5 py-3 border-b border-border">
        <p className="text-sm font-medium text-ink">{title}</p>
      </div>
      {events.length === 0 ? (
        <p className="text-sm text-ink-faint px-5 py-6 text-center">{empty}</p>
      ) : (
        <div className="divide-y divide-border">
          {events.map((e) => (
            <div key={e.id}>
              <button
                onClick={() => setExpanded(expanded === e.id ? null : e.id)}
                className="w-full flex items-center justify-between px-5 py-3 text-sm text-left hover:bg-surface-muted"
              >
                <div>
                  <p className="text-ink">{e.operation} — {e.user}</p>
                  <p className="text-ink-faint text-xs font-data">{e.timestamp}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill label={e.riskLevel} className={riskLevelClasses(e.riskLevel)} />
                  <StatusPill label={decisionLabel(e.decision)} className={decisionClasses(e.decision)} />
                </div>
              </button>
              {expanded === e.id && (
                <div className="px-5 pb-4 text-sm text-ink-soft bg-surface-muted">
                  <p><span className="text-ink-faint">Affected user:</span> {e.user} ({e.role})</p>
                  <p><span className="text-ink-faint">Operation:</span> {e.operation} — ₹{e.amount.toLocaleString("en-IN")}</p>
                  <p><span className="text-ink-faint">Device:</span> {e.device} &nbsp; <span className="text-ink-faint">Location:</span> {e.location}</p>
                  <p><span className="text-ink-faint">Risk score:</span> {e.riskScore}/100 ({e.riskLevel})</p>
                  <p><span className="text-ink-faint">Reason:</span> {e.reason}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["analyst"]}>
      <AnalystDashboard />
    </RequireRole>
  );
}
