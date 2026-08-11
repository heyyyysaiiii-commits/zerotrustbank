"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { DEMO_USERS } from "./demo-data";
import { AuditEvent, PolicyDecision, RiskLevel, SessionState, User } from "./types";

interface SessionContextValue {
  user: User | null;
  sessionState: SessionState;
  sessionStart: string | null;
  currentRiskLevel: RiskLevel | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  auditLog: AuditEvent[];
  addAuditEvent: (event: Omit<AuditEvent, "id" | "timestamp" | "user" | "role">) => void;
  setSessionState: (state: SessionState) => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [sessionStart, setSessionStart] = useState<string | null>(null);
  const [sessionState, setSessionState] = useState<SessionState>("normal");
  const [currentRiskLevel, setCurrentRiskLevel] = useState<RiskLevel | null>(null);
  const [auditLog, setAuditLog] = useState<AuditEvent[]>([]);

  const login = useCallback((username: string, password: string) => {
    const match = DEMO_USERS.find((u) => u.username === username && u.password === password);
    if (!match) return false;
    setUser(match);
    setSessionStart(new Date().toISOString());
    setSessionState("normal");
    setCurrentRiskLevel("LOW");
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setSessionStart(null);
    setSessionState("normal");
    setCurrentRiskLevel(null);
  }, []);

  const addAuditEvent = useCallback(
    (event: Omit<AuditEvent, "id" | "timestamp" | "user" | "role">) => {
      if (!user) return;
      const decision: PolicyDecision = event.decision;
      setCurrentRiskLevel(event.riskLevel);
      if (decision === "QUARANTINE") setSessionState("quarantined");
      else if (decision === "ISOLATE") setSessionState("isolated");
      else if (decision === "STEP_UP_MFA" || decision === "BLOCK") setSessionState("elevated");
      else setSessionState((prev) => (prev === "quarantined" || prev === "isolated" ? prev : "normal"));

      setAuditLog((prev) => [
        {
          ...event,
          id: `evt-${prev.length + 1}-${Date.now()}`,
          timestamp: new Date().toLocaleString("en-IN", { hour12: true }),
          user: user.name,
          role: user.role,
        },
        ...prev,
      ]);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      sessionState,
      sessionStart,
      currentRiskLevel,
      login,
      logout,
      auditLog,
      addAuditEvent,
      setSessionState,
    }),
    [user, sessionState, sessionStart, currentRiskLevel, login, logout, auditLog, addAuditEvent]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
