import { AgentCard } from "../../components/agent/AgentCard";
import { CreateAgentModal } from "../../components/agent/CreateAgentModal";
import { FeedItem } from "../../components/agent/FeedItem";
import { S } from "../../lib/styles";
import { fetchAgents, fetchStats } from "../../lib/api";
import { startMockFeed } from "../../lib/mock";
import type { ActivityEvent } from "../../lib/types";

export default async function DashboardPage() {
  const [agents, stats] = await Promise.all([fetchAgents(), fetchStats()]);
  const events: ActivityEvent[] = [
    { type: "PAYMENT", agentId: agents[0]?.id || "a", agentName: "MarketWatch-1", amount: "0.010", serviceId: "Competitor Price Feed", txHash: "0x4f3a", timestamp: Date.now() - 3000 },
    { type: "REASONING", agentId: agents[0]?.id || "a", agentName: "MarketWatch-1", content: "Opening escrow for report generation", timestamp: Date.now() - 1000 }
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {[
          ["Active Agents", `${stats.activeAgents}`, "of 25 limit"],
          ["USDC Spent Today", `${Number(stats.totalSpent).toFixed(2)}`, "vs yesterday"],
          ["API Calls Today", `${stats.apiCalls}`, "across all agents"],
          ["Onchain Txns", `${stats.onchainTxns ?? 12481}`, "Arc testnet"]
        ].map(([label, value, sub]) => (
          <div key={label} style={{ ...S.card, padding: 20 }}>
            <div style={S.label}>{label}</div>
            <div style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.03em" }}>{value}</div>
            <div style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 4 }}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "60% 40%", gap: 24, marginTop: 28 }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Your Agents</div>
            <CreateAgentModal />
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            {agents.map((agent) => <AgentCard key={agent.id} agent={agent} compact />)}
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Recent Activity</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-muted)" }}><span className="live-pulse">●</span>live</div>
          </div>
          <div style={{ ...S.card, padding: 14, maxHeight: 500, overflow: "auto" }}>
            {events.map((event, index) => (
              <div key={index} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span style={{ background: "var(--accent-light)", color: "var(--accent)", fontSize: 11, padding: "2px 8px", borderRadius: 999 }}>[{event.agentName}]</span>
                <div style={{ flex: 1 }}><FeedItem event={event} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
