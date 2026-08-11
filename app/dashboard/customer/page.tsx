"use client";

import Link from "next/link";
import { RequireRole } from "@/components/RequireRole";
import { StatusPill } from "@/components/StatusPill";
import { useSession } from "@/lib/session-context";
import { sessionStateClasses, sessionStateLabel, riskLevelClasses } from "@/lib/ui";
import { ACCOUNT_SUMMARY } from "@/lib/demo-data";

function CustomerDashboard() {
  const { user, sessionState, currentRiskLevel, sessionStart } = useSession();
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-ink">Account Overview</h1>
        <p className="text-sm text-ink-faint">{user.accountId}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 border border-border rounded bg-surface p-5">
          <p className="text-xs uppercase tracking-wide text-ink-faint">Available Balance</p>
          <p className="font-data text-3xl font-semibold text-ink mt-1">
            ₹{ACCOUNT_SUMMARY.balance.toLocaleString("en-IN")}
          </p>
          <Link
            href="/transaction"
            className="inline-block mt-4 bg-accent text-white text-sm font-medium rounded px-4 py-2 hover:opacity-90"
          >
            Request Transaction
          </Link>
        </div>

        <div className="border border-border rounded bg-surface p-5 space-y-3">
          <p className="text-xs uppercase tracking-wide text-ink-faint">Security Status</p>
          <div className="flex items-center gap-2">
            {currentRiskLevel && <StatusPill label={currentRiskLevel} className={riskLevelClasses(currentRiskLevel)} />}
            <StatusPill label={sessionStateLabel(sessionState)} className={sessionStateClasses(sessionState)} />
          </div>
          <dl className="text-sm space-y-1.5 pt-2 border-t border-border">
            <div className="flex justify-between">
              <dt className="text-ink-faint">Current device</dt>
              <dd className="text-ink text-right">{user.registeredDevice}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-faint">Current location</dt>
              <dd className="text-ink">{user.trustedLocation}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-faint">Session start</dt>
              <dd className="text-ink font-data text-xs">
                {sessionStart ? new Date(sessionStart).toLocaleTimeString("en-IN") : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border border-border rounded bg-surface">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-sm font-medium text-ink">Recent Transactions</p>
        </div>
        <div className="divide-y divide-border">
          {ACCOUNT_SUMMARY.recentTransactions.map((t) => (
            <div key={t.description + t.date} className="flex items-center justify-between px-5 py-3 text-sm">
              <div>
                <p className="text-ink">{t.description}</p>
                <p className="text-ink-faint text-xs">{t.date}</p>
              </div>
              <p className={`font-data ${t.amount < 0 ? "text-ink-soft" : "text-allow"}`}>
                {t.amount < 0 ? "-" : "+"}₹{Math.abs(t.amount).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <RequireRole roles={["customer"]}>
      <CustomerDashboard />
    </RequireRole>
  );
}
