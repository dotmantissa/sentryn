"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { truncateAddress } from "../../lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/agents", label: "Agents" },
  { href: "/dashboard/marketplace", label: "Marketplace" }
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const walletAddress = "0x4f3a89202ec50f30d4ff90c31d12ba12c2b9f21d";

  return (
    <aside className="hidden border-r border-[var(--border)] bg-[var(--bg-card)] px-4 py-5 md:block">
      <Link href="/" className="mb-10 block text-[28px] font-semibold tracking-[-0.04em]">
        sentryn<span className="text-[var(--accent)]">.</span>
      </Link>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-[10px] border-l-2 px-4 py-3 text-[14px] transition-default ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-light)] text-[var(--accent)]"
                  : "border-transparent text-[var(--text-muted)] hover:bg-[var(--bg)]"
              }`}
            >
              <span className="hidden lg:inline">{item.label}</span>
              <span className="lg:hidden">{item.label.slice(0, 1)}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex h-[calc(100vh-260px)] flex-col justify-end gap-3">
        <button className="mono rounded-[10px] bg-[var(--bg)] px-3 py-3 text-left text-[12px] text-[var(--text-muted)]">
          {truncateAddress(walletAddress)}
        </button>
        <div className="rounded-[10px] border border-[var(--border)] px-3 py-3 text-[13px] text-[var(--text-muted)]">
          <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Wallet balance</div>
          <div className="mt-1 text-[18px] font-semibold text-[var(--text)]">42.10 USDC</div>
        </div>
        <a href="#" className="text-[13px] text-[var(--text-muted)]">Docs ↗</a>
      </div>
    </aside>
  );
}
