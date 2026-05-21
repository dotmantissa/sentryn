"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { truncateAddress } from "../../lib/utils";

function OverviewIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor"/><rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor"/><rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor"/><rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor"/></svg>;
}
function AgentsIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="3" width="10" height="8" rx="2" stroke="currentColor"/><circle cx="6" cy="7" r="1" fill="currentColor"/><circle cx="10" cy="7" r="1" fill="currentColor"/><path d="M6 12.5h4M8 1.5v1.5" stroke="currentColor" strokeLinecap="round"/></svg>;
}
function StoreIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5 6.5h11v6.5H2.5z" stroke="currentColor"/><path d="M3 6.5 4.5 3h7L13 6.5" stroke="currentColor" strokeLinejoin="round"/><path d="M6 9.5h4" stroke="currentColor" strokeLinecap="round"/></svg>;
}

const items = [
  { href: "/dashboard", label: "Overview", icon: <OverviewIcon /> },
  { href: "/dashboard/agents", label: "Agents", icon: <AgentsIcon /> },
  { href: "/dashboard/marketplace", label: "Marketplace", icon: <StoreIcon /> }
];

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = false;
  const wallet = "0x4f3a89202ec50f30d4ff90c31d12ba12c2b9f21d";
  return (
    <aside style={{ width: 240, height: "100vh", position: "fixed", top: 0, left: 0, background: "var(--bg-card)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 62, padding: "0 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", fontWeight: 600, fontSize: 18 }}>
        sentryn<span style={{ color: "var(--accent)" }}>.</span>
      </div>
      <div style={{ flex: 1, padding: "16px 12px" }}>
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: active ? 500 : 400,
                color: active ? "var(--accent)" : "var(--text-muted)",
                cursor: "pointer",
                textDecoration: "none",
                transition: "background .15s",
                background: active ? "var(--accent-light)" : "transparent",
                borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
                marginBottom: 4
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div style={{ padding: 16, borderTop: "1px solid var(--border)" }}>
        <div style={{ background: "var(--bg)", borderRadius: 8, padding: "8px 10px", fontSize: 11, fontFamily: "monospace", color: "var(--text-faint)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{truncateAddress(wallet)}</span>
          <button onClick={() => navigator.clipboard.writeText(wallet)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-faint)" }}>⧉</button>
        </div>
        <a href="#" style={{ display: "inline-block", marginTop: 12, fontSize: 12.5, color: "var(--text-faint)" }}>Docs ↗</a>
      </div>
    </aside>
  );
}
