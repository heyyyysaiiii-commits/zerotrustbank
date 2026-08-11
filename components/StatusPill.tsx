export function StatusPill({ label, className }: { label: string; className: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold tracking-wide uppercase font-data ${className}`}
    >
      {label}
    </span>
  );
}
