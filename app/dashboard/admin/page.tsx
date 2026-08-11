"use client";

import Link from "next/link";
import { RequireRole } from "@/components/RequireRole";
import { useSession } from "@/lib/session-context";
import { DEMO_USERS, OTHER_CUSTOMERS } from "@/lib/demo-data";
import { StatusPill } from "@/components/StatusPill";
import { decisionClasses, decisionLabel, riskLevelClasses } from "@/lib/ui";

const APPLICATIONS = [
  { name: "Account Overview", sensitivity: "LOW" },
  { name: "Transaction History", sensitivity: "LOW" },
  { name: "Profile", sensitivity: "MEDIUM" },
  { name: "Add Beneficiary", sensitivity: "HIGH" },
  { name: "Fund Transfer", sensitivity: "HIGH" },
  { name: "High-Value Transfer", sensitivity: "CRITICAL" },
  { name: "Security Settings", sensitivity: "HIGH" },
];

function AdminConsole() {
  const { auditLog } = useSession();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Admin Console</h1>
        <p className="text-sm text-ink-faint">Bank Admin — full visibility, policy configuration review.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Panel title="Users">
          <div className="divide-y divide-border">
            {DEMO_USERS.map((u) => (
              <div key={u.id} className="flex items-center justify-between px-5 py-2.5 text-sm">
                <span className="text-ink">{u.name}</span>
                <span className="text-ink-faint capitalize">{u.role}</span>
              </div>
            ))}
            {OTHER_CUSTOMERS.map((name) => (
              <div key={name} className="flex items-center justify-between px-5 py-2.5 text-sm">
                <span className="text-ink">{name}</span>
                <span className="text-ink-faint">customer</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Applications & Sensitivity">
          <div className="divide-y divide-border">
            {APPLICATIONS.map((a) => (
              <div key={a.name} className="flex items-center justify-between px-5 py-2.5 text-sm">
                <span className="text-ink">{a.name}</span>
                <span className="text-ink-faint font-data text-xs">{a.sensitivity}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Policy Configuration Review">
        <div className="px-5 py-4 text-sm text-ink-soft space-y-2">
          <p>LOW risk with a compliant, registered device and normal context → <b className="text-ink">ALLOW</b></p>
          <p>MEDIUM risk → <b className="text-ink">STEP-UP MFA</b></p>
          <p>HIGH risk on a sensitive operation → <b className="text-ink">ISOLATE</b>; on a routine one → <b className="text-ink">STEP-UP MFA</b></p>
          <p>CRITICAL risk → <b className="text-ink">BLOCK</b></p>
          <p>Repeated critical indicators together (impossible travel + suspicious session + abnormal behavior) → <b className="text-ink">QUARANTINE</b></p>
        </div>
        <div className="px-5 pb-4">
          <Link href="/policy-criteria" className="text-sm text-accent hover:underline">View full policy criteria →</Link>
        </div>
      </Panel>

      <Panel title="Recent Security Events">
        {auditLog.length === 0 ? (
          <p className="text-sm text-ink-faint px-5 py-6 text-center">No events recorded yet in this session.</p>
        ) : (
          <div className="divide-y divide-border">
            {auditLog.slice(0, 6).map((e) => (
              <div key={e.id} className="flex items-center justify-between px-5 py-2.5 text-sm">
                <div>
                  <p className="text-ink">{e.operation} — {e.user}</p>
                  <p className="text-ink-faint text-xs font-data">{e.timestamp}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill label={e.riskLevel} className={riskLevelClasses(e.riskLevel)} />
                  <StatusPill label={decisionLabel(e.decision)} className={decisionClasses(e.decision)} />
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="px-5 py-3 border-t border-border">
          <Link href="/audit" className="text-sm text-accent hover:underline">Open full audit log →</Link>
        </div>
      </Panel>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border rounded bg-surface">
      <div className="px-5 py-3 border-b border-border">
        <p className="text-sm font-medium text-ink">{title}</p>
      </div>
      {children}
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["admin"]}>
      <AdminConsole />
    </RequireRole>
  );
}
