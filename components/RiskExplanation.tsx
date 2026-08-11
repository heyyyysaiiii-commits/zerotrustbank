import { PolicyResult, RiskAssessment } from "@/lib/types";
import { decisionClasses, decisionLabel, riskLevelClasses } from "@/lib/ui";
import { StatusPill } from "./StatusPill";

const statusMark: Record<string, string> = { pass: "✓", warn: "⚠", fail: "✕" };
const statusColor: Record<string, string> = {
  pass: "text-allow",
  warn: "text-warn",
  fail: "text-block",
};

export function RiskExplanation({ assessment, policy }: { assessment: RiskAssessment; policy: PolicyResult }) {
  return (
    <div className="border border-border rounded bg-surface">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-faint">Risk Assessment</p>
          <p className="font-data text-3xl font-semibold text-ink mt-1">
            {assessment.score}
            <span className="text-base text-ink-faint"> / 100</span>
          </p>
        </div>
        <StatusPill label={assessment.level} className={riskLevelClasses(assessment.level)} />
      </div>

      <div className="divide-y divide-border">
        {assessment.signals.map((signal) => (
          <div key={signal.label} className="px-5 py-2.5 flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className={`font-data font-semibold ${statusColor[signal.status]}`}>{statusMark[signal.status]}</span>
              <div className="min-w-0">
                <p className="text-ink font-medium">{signal.label}</p>
                <p className="text-ink-faint text-xs truncate">{signal.detail}</p>
              </div>
            </div>
            <span className="font-data text-xs text-ink-soft shrink-0">
              {signal.contribution > 0 ? "+" : ""}
              {signal.contribution}
            </span>
          </div>
        ))}
      </div>

      <div className="px-5 py-4 border-t border-border bg-surface-muted rounded-b">
        <p className="text-xs uppercase tracking-wide text-ink-faint mb-2">Policy Decision</p>
        <div className="flex items-center gap-3 mb-2">
          <StatusPill label={decisionLabel(policy.decision)} className={decisionClasses(policy.decision)} />
        </div>
        <p className="text-sm text-ink-soft">{policy.reason}</p>
      </div>
    </div>
  );
}
