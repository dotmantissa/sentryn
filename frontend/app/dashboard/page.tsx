import { ActivityFeed } from "../../components/agent/ActivityFeed";
import { AgentCard } from "../../components/agent/AgentCard";
import { CreateAgentModal } from "../../components/agent/CreateAgentModal";
import { Card } from "../../components/ui/Card";
import { Tag } from "../../components/ui/Tag";
import { fetchAgents, fetchStats } from "../../lib/api";

export default async function DashboardPage() {
  const [agents, stats] = await Promise.all([fetchAgents(), fetchStats()]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-4">
        {[
          ["Active Agents", String(stats.activeAgents), `of ${Math.max(25, stats.totalAgents)} limit`],
          ["USDC Spent Today", `$${Number(stats.totalSpent).toFixed(2)}`, "vs $2.10 yesterday"],
          ["API Calls Today", String(stats.apiCalls), `across ${stats.activeAgents} agents`],
          ["Onchain Txns", String(stats.onchainTxns ?? 12481), "Arc testnet"]
        ].map(([label, value, sub]) => (
          <Card key={label} className="p-5">
            <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">{label}</div>
            <div className="mt-3 text-[36px] font-semibold tracking-[-0.03em]">{value}</div>
            <div className="mt-2 text-[12px] text-[var(--text-muted)]">{sub}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr,0.9fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.03em]">Your Agents</h2>
              <p className="text-[13px] text-[var(--text-muted)]">Budget-aware AI workers with their own wallets.</p>
            </div>
            <CreateAgentModal triggerLabel="New Agent" />
          </div>
          <div className="grid gap-4">
            {agents.map((agent) => <AgentCard key={agent.id} agent={agent} />)}
          </div>
        </section>

        <section>
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[24px] font-semibold tracking-[-0.03em]">Recent Activity</h2>
                <p className="mt-1 flex items-center gap-2 text-[12px] text-[var(--text-faint)]">
                  <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--accent-mid)]" />
                  Live
                </p>
              </div>
              <Tag>Global</Tag>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              <ActivityFeed agentId={agents[0]?.id || "agent-marketwatch-1"} />
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
