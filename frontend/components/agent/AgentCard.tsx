import Link from "next/link";
import { S } from "../../lib/styles";
import type { Agent } from "../../lib/types";
import { truncateAddress } from "../../lib/utils";
import { StatusPill } from "../ui/StatusPill";
import { BudgetBar } from "../ui/BudgetBar";
import { Button } from "../ui/Button";

export function AgentCard({ agent, compact = false }: { agent: Agent; compact?: boolean }) {
  return (
    <div style={{ ...S.card, padding: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontWeight: 600, fontSize: 18 }}>{agent.name}</div>
        <StatusPill status={agent.status} />
      </div>
      <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 6 }}>{agent.taskDescription}</div>
      <div style={{ fontFamily: "monospace", fontSize: 11, color: "var(--text-faint)", marginTop: 8 }}>{truncateAddress(agent.walletAddress)}</div>
      <div style={{ marginTop: 14 }}><BudgetBar spent={agent.spent} ceiling={agent.budgetCeiling} /></div>
      {!compact ? (
        <div style={{ marginTop: 12, fontSize: 12, color: "var(--text-muted)", display: "grid", gap: 6 }}>
          <div>• Pricing feed queried</div>
          <div>• Channel opened</div>
          <div>• Report pending</div>
        </div>
      ) : null}
      <div style={{ marginTop: 14 }}>
        <Button href={`/dashboard/agents/${agent.id}`} variant="ghost" size="sm" fullWidth>View Agent →</Button>
      </div>
    </div>
  );
}
