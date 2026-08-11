"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/session-context";
import { StatusPill } from "./StatusPill";
import { riskLevelClasses, sessionStateClasses, sessionStateLabel } from "@/lib/ui";

const NAV_ITEMS: { href: string; label: string; roles: Array<"customer" | "analyst" | "admin"> }[] = [
  { href: "/dashboard/customer", label: "Account Overview", roles: ["customer"] },
  { href: "/transaction", label: "Transaction Center", roles: ["customer"] },
  { href: "/dashboard/analyst", label: "Security Dashboard", roles: ["analyst"] },
  { href: "/dashboard/admin", label: "Admin Console", roles: ["admin"] },
  { href: "/audit", label: "Audit Log", roles: ["analyst", "admin"] },
  { href: "/security-center", label: "Security Center", roles: ["customer", "analyst", "admin"] },
  { href: "/architecture", label: "Zero Trust Architecture", roles: ["customer", "analyst", "admin"] },
  { href: "/policy-criteria", label: "Policy Criteria", roles: ["customer", "analyst", "admin"] },
  { href: "/zscaler-mapping", label: "Zscaler Concept Map", roles: ["customer", "analyst", "admin"] },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout, sessionState, currentRiskLevel } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return null;

  const items = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 shrink-0 bg-nav-bg text-nav-ink flex flex-col">
        <div className="px-5 py-5 border-b border-white/10">
          <p className="font-data text-sm tracking-widest text-nav-ink-active">ZEROTRUSTBANK</p>
          <p className="text-[11px] text-nav-ink/70 mt-0.5">Adaptive Security Demo</p>
        </div>
        <nav className="flex-1 py-3">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-5 py-2.5 text-sm border-l-2 transition-colors ${
                  active
                    ? "border-l-white text-nav-ink-active bg-white/5"
                    : "border-l-transparent text-nav-ink hover:text-nav-ink-active hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-5 py-4 border-t border-white/10 text-xs text-nav-ink/60">
          Fictional educational environment — not a real banking system.
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 shrink-0 bg-surface border-b border-border flex items-center justify-between px-6">
          <div>
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p className="text-xs text-ink-faint capitalize">{user.role === "admin" ? "Bank Admin" : user.role === "analyst" ? "Security Analyst" : "Customer"}</p>
          </div>
          <div className="flex items-center gap-3">
            {currentRiskLevel && <StatusPill label={`Risk: ${currentRiskLevel}`} className={riskLevelClasses(currentRiskLevel)} />}
            <StatusPill label={sessionStateLabel(sessionState)} className={sessionStateClasses(sessionState)} />
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="text-sm text-ink-soft hover:text-ink border border-border rounded px-3 py-1.5 hover:border-border-strong transition-colors"
            >
              Log out
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
