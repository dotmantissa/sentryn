import { AgentCard } from "../../../components/agent/AgentCard";
import { CreateAgentModal } from "../../../components/agent/CreateAgentModal";
import { fetchAgents } from "../../../lib/api";

export default async function AgentsPage() {
  const agents = await fetchAgents();
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>Agents</div>
          <div style={{ marginTop: 8, fontSize: 14, color: "var(--text-muted)" }}>{agents.length} configured</div>
        </div>
        <CreateAgentModal />
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {["All", "Running", "Idle", "Completed", "Budget Exhausted"].map((item, index) => (
          <button key={item} style={index === 0 ? { ...{ background: "var(--cta)", color: "#fff" }, display: "inline-flex", alignItems: "center", padding: "8px 16px", borderRadius: 999, border: "none" } : { display: "inline-flex", alignItems: "center", padding: "8px 16px", borderRadius: 999, border: "1px solid var(--border-card)", background: "#fff", color: "var(--text-muted)" }}>{item}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {agents.map((agent) => <AgentCard key={agent.id} agent={agent} />)}
      </div>
    </div>
  );
}
