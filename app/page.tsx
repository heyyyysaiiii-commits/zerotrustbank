"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/session-context";

const DEMO_LOGINS = [
  { username: "customer", password: "demo123", label: "Customer", who: "Sai" },
  { username: "analyst", password: "demo123", label: "Security Analyst", who: "Maya Chen" },
  { username: "admin", password: "demo123", label: "Bank Admin", who: "Arjun Kapoor" },
];

export default function LoginPage() {
  const { login } = useSession();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (u?: string, p?: string) => {
    const ok = login(u ?? username, p ?? password);
    if (!ok) {
      setError("Invalid demo credentials.");
      return;
    }
    const role = (u ?? username) === "customer" ? "customer" : (u ?? username) === "analyst" ? "analyst" : "admin";
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-muted px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <p className="font-data text-xs tracking-widest text-accent">ZEROTRUSTBANK</p>
          <h1 className="text-xl font-semibold text-ink mt-1">Adaptive Security Demonstration</h1>
          <p className="text-sm text-ink-faint mt-1">Demo environment — fictional accounts only.</p>
        </div>

        <div className="bg-surface border border-border rounded p-6">
          <label className="block text-xs text-ink-faint mb-1">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-border rounded px-3 py-2 text-sm mb-3 focus:border-accent"
            placeholder="customer / analyst / admin"
          />
          <label className="block text-xs text-ink-faint mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-border rounded px-3 py-2 text-sm mb-4 focus:border-accent"
            placeholder="demo123"
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          {error && <p className="text-block text-sm mb-3">{error}</p>}
          <button
            onClick={() => submit()}
            className="w-full bg-accent text-white text-sm font-medium rounded py-2 hover:opacity-90"
          >
            Sign in
          </button>
        </div>

        <div className="mt-5 bg-surface border border-border rounded p-4">
          <p className="text-xs uppercase tracking-wide text-ink-faint mb-2">Demo Access — Demo Authentication</p>
          <div className="space-y-1.5">
            {DEMO_LOGINS.map((d) => (
              <button
                key={d.username}
                onClick={() => submit(d.username, d.password)}
                className="w-full flex items-center justify-between text-sm px-2.5 py-1.5 rounded hover:bg-surface-muted"
              >
                <span className="text-ink">{d.label} <span className="text-ink-faint">({d.who})</span></span>
                <span className="font-data text-xs text-ink-faint">{d.username} / demo123</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
