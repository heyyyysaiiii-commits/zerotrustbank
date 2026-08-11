"use client";

import { useState } from "react";

const DEMO_OTP = "123456";

export function MfaModal({ onVerified, onCancel }: { onVerified: () => void; onCancel: () => void }) {
  const [otp, setOtp] = useState("");
  const [status, setStatus] = useState<"idle" | "failed">("idle");

  const submit = () => {
    if (otp === DEMO_OTP) {
      onVerified();
    } else {
      setStatus("failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 px-4">
      <div className="bg-surface border border-border rounded max-w-sm w-full p-6">
        <p className="text-xs uppercase tracking-wide text-warn font-semibold">Additional verification required</p>
        <h2 className="text-lg font-semibold text-ink mt-1">Step-Up MFA</h2>
        <p className="text-sm text-ink-soft mt-2">
          Risk signals on this request require a second verification step before it can proceed. Simulated MFA for
          demonstration — no real SMS, email, or authenticator app is used.
        </p>

        <label className="block text-xs text-ink-faint mt-4 mb-1">Demo OTP (use 123456)</label>
        <input
          value={otp}
          onChange={(e) => {
            setOtp(e.target.value);
            setStatus("idle");
          }}
          maxLength={6}
          className="w-full border border-border rounded px-3 py-2 font-data text-sm focus:border-accent"
          placeholder="Enter 6-digit code"
        />
        {status === "failed" && <p className="text-block text-sm mt-2">Verification failed. Try 123456.</p>}

        <div className="flex gap-2 mt-5">
          <button onClick={submit} className="flex-1 bg-accent text-white text-sm font-medium rounded py-2 hover:opacity-90">
            Verify
          </button>
          <button onClick={onCancel} className="flex-1 border border-border text-ink-soft text-sm rounded py-2 hover:border-border-strong">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
