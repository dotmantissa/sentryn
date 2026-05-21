import { ActivityFeed } from "../../../../components/agent/ActivityFeed";
import { SpendChart } from "../../../../components/agent/SpendChart";
import { WalletCard } from "../../../../components/agent/WalletCard";
import { S } from "../../../../lib/styles";
import { fetchAgent } from "../../../../lib/api";
import { StatusPill } from "../../../../components/ui/StatusPill";
import { Button } from "../../../../components/ui/Button";
import { truncateAddress } from "../../../../lib/utils";

export default async function AgentDetailPage({ params }: { params: { id: string } }) {
  const agent = await fetchAgent(params.id);
  if (!agent) return <div>Agent not found</div>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "55% 45%", gap: 24 }}>
      <div>
        <div style={{ ...S.card, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{agent.name}</div>
                <StatusPill status={agent.status} />
              </div>
              <div style={{ color: "var(--text-muted)", marginTop: 8 }}>{agent.taskDescription}</div>
              <div style={{ fontFamily: "monospace", fontSize: 12, color: "var(--text-faint)", marginTop: 8 }}>{truncateAddress(agent.walletAddress)} ↗</div>
            </div>
            <Button>Run Task</Button>
          </div>
        </div>
        <div style={{ marginTop: 16 }}><WalletCard walletId={agent.walletId} walletAddress={agent.walletAddress} ceiling={agent.budgetCeiling} /></div>
        <div style={{ marginTop: 16 }}><SpendChart agentId={agent.id} /></div>
        <div style={{ ...S.card, padding: 24, marginTop: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Services Used</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr><th style={{ textAlign: "left", paddingBottom: 12 }}>Service</th><th style={{ textAlign: "left", paddingBottom: 12 }}>Pricing Model</th><th style={{ textAlign: "left", paddingBottom: 12 }}>Calls</th><th style={{ textAlign: "left", paddingBottom: 12 }}>Total Paid</th><th style={{ textAlign: "left", paddingBottom: 12 }}>Last Used</th></tr></thead>
            <tbody>
              {(agent.transactions || []).map((tx) => (
                <tr key={tx.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "12px 0" }}>{tx.serviceId}</td>
                  <td>{tx.txType}</td>
                  <td>1</td>
                  <td style={{ fontFamily: "monospace" }}>{tx.amount.toFixed(3)}</td>
                  <td style={{ color: "var(--text-muted)" }}>{new Date(tx.createdAt).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ position: "sticky", top: 80, alignSelf: "start", height: "calc(100vh - 112px)" }}>
        <ActivityFeed agentId={agent.id} />
      </div>
    </div>
  );
}
