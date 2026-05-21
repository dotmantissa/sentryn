import type { Metadata } from "next";
import { CreateAgentModal } from "../../components/agent/CreateAgentModal";
import { DashboardSidebar } from "../../components/nav/DashboardSidebar";

export const metadata: Metadata = {
  title: "Sentryn Dashboard"
};

function routeTitle(pathname: string) {
  if (pathname.includes("/agents/")) return "Agent Detail";
  if (pathname.includes("/agents")) return "Agents";
  if (pathname.includes("/marketplace")) return "Marketplace";
  return "Overview";
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const title = routeTitle("");
  return (
    <div className="dashboard-grid">
      <DashboardSidebar />
      <div className="min-w-0">
        <div className="flex h-[56px] items-center justify-between border-b border-[var(--border)] bg-[var(--bg-card)] px-4 md:px-6">
          <h1 className="text-[20px] font-semibold tracking-[-0.03em]">{title}</h1>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-light)] px-3 py-1 text-[12px] font-medium text-[var(--accent)]">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--accent-mid)]" />
              Arc Testnet
            </div>
            <CreateAgentModal triggerLabel="Launch Agent" />
          </div>
        </div>
        <div className="p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
}
