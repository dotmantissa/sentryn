import { AgentCard } from "../../../components/agent/AgentCard";
import { CreateAgentModal } from "../../../components/agent/CreateAgentModal";
import { Tag } from "../../../components/ui/Tag";
import { fetchAgents } from "../../../lib/api";

export default async function AgentsPage() {
  const agents = await fetchAgents();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[34px] font-semibold tracking-[-0.03em]">Agents <span className="ml-2 rounded-full bg-[var(--accent-light)] px-3 py-1 text-[13px] text-[var(--accent)]">{agents.length}</span></h1>
          <p className="mt-2 text-[14px] text-[var(--text-muted)]">Run budget-constrained service discovery and payment flows.</p>
        </div>
        <CreateAgentModal />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {["All", "Running", "Idle", "Completed", "Budget Exhausted"].map((filter, index) => (
          <button key={filter} className={index === 0 ? "btn-primary px-4 py-2 text-[13px]" : "btn-ghost px-4 py-2 text-[13px]"}>{filter}</button>
        ))}
        <div className="ml-auto rounded-full border border-[var(--border-card)] bg-white px-4 py-2 text-[13px] text-[var(--text-muted)]">Sort: Last Active</div>
      </div>
      {agents.length === 0 ? (
        <div className="card flex min-h-[360px] flex-col items-center justify-center gap-4 p-8 text-center">
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden="true">
            <rect x="20" y="18" width="44" height="32" rx="12" fill="var(--accent-light)" stroke="var(--accent)" />
            <circle cx="34" cy="34" r="4" fill="var(--accent)" />
            <circle cx="50" cy="34" r="4" fill="var(--accent)" />
            <rect x="30" y="54" width="24" height="6" rx="3" fill="var(--accent)" />
          </svg>
          <h2 className="text-[24px] font-semibold tracking-[-0.03em]">No agents yet</h2>
          <p className="max-w-[360px] text-[14px] text-[var(--text-muted)]">Create your first agent to get started</p>
          <CreateAgentModal />
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {agents.map((agent) => <AgentCard key={agent.id} agent={agent} expanded />)}
        </div>
      )}
    </div>
  );
}
