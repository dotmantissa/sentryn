"use client";

import { usePathname } from "next/navigation";
import { Button } from "../ui/Button";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/agents": "Agents",
  "/dashboard/marketplace": "Marketplace"
};

export function Topbar() {
  const pathname = usePathname();
  const title = pathname.startsWith("/dashboard/agents/") ? "Agent Detail" : titles[pathname] || "Overview";
  return (
    <div style={{ height: 56, background: "var(--bg-card)", borderBottom: "1px solid var(--border)", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ background: "var(--accent-light)", color: "var(--accent)", fontSize: 11.5, fontWeight: 500, padding: "4px 10px", borderRadius: 6, display: "flex", alignItems: "center", gap: 6 }}>
          <span className="live-pulse">●</span> Arc Testnet
        </div>
        <Button href="/dashboard/agents" size="sm">Launch Agent</Button>
      </div>
    </div>
  );
}
