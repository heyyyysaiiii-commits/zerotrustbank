import type { Metadata } from "next";
import { SessionProvider } from "@/lib/session-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZeroTrustBank — Adaptive Security Demonstration",
  description: "Fictional educational Zero Trust banking security prototype.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
