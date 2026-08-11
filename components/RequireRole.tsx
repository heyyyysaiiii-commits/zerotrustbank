"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/session-context";
import { Role } from "@/lib/types";
import { AppShell } from "./AppShell";

export function RequireRole({ roles, children }: { roles: Role[]; children: React.ReactNode }) {
  const { user } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/");
    } else if (!roles.includes(user.role)) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, roles, router]);

  if (!user || !roles.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-faint text-sm">
        Redirecting…
      </div>
    );
  }

  return <AppShell>{children}</AppShell>;
}
