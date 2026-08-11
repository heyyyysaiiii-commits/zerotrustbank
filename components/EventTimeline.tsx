const STEPS = [
  "Identity verified",
  "Device posture checked",
  "Location evaluated",
  "Transaction classified",
  "Risk calculated",
  "Policy evaluated",
  "Access decision",
];

export function EventTimeline({ time }: { time: string }) {
  return (
    <ol className="border border-border rounded bg-surface divide-y divide-border">
      {STEPS.map((step, i) => (
        <li key={step} className="flex items-center gap-3 px-4 py-2.5 text-sm">
          <span className="font-data text-xs text-ink-faint w-14 shrink-0">{time}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          <span className="text-ink">{step}</span>
          <span className="ml-auto text-ink-faint text-xs font-data">{String(i + 1).padStart(2, "0")}</span>
        </li>
      ))}
    </ol>
  );
}
