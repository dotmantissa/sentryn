import Link from "next/link";
import type { Agent } from "../../lib/mock";
import { formatUSDC, timeAgo, truncateAddress } from "../../lib/utils";
import { Card } from "../ui/Card";
import { StatusPill } from "../ui/StatusPill";
import { BudgetBar } from "./BudgetBar";

export function AgentCard({ agent, expanded = false }: { agent: Agent; expanded?: boolean }) {
  return (
    <Card className="group p-5 hover:translate-y-[-1px] hover:shadow-[var(--shadow-md)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[24px] font-semibold tracking-[-0.03em]">{agent.name}</h3>
          <p className={`mt-2 text-[14px] text-[var(--text-muted)] ${expanded ? "line-clamp-2" : "line-clamp-1"}`}>{agent.taskDescription}</p>
        </div>
        <StatusPill status={agent.status} />
      </div>
      <div className="mt-4 text-[12px] text-[var(--text-faint)]">
        <span className="mono">{truncateAddress(agent.walletAddress)}</span>
      </div>
      <div className="mt-4">
        <BudgetBar spent={agent.spent} budget={agent.budgetCeiling} />
      </div>
      <div className="mt-3 flex items-center justify-between text-[13px] text-[var(--text-muted)]">
        <span>{formatUSDC(agent.spent)} / {formatUSDC(agent.budgetCeiling)}</span>
        <span>{timeAgo(new Date(agent.createdAt).getTime())}</span>
      </div>
      {expanded ? (
        <div className="mt-4 space-y-2 text-[12px] text-[var(--text-muted)]">
          <div>• Checked pricing feed health</div>
          <div>• Opened nanopayment channel</div>
          <div>• Queued report generation</div>
        </div>
      ) : null}
      <Link href={`/dashboard/agents/${agent.id}`} className="btn-ghost mt-5 w-full justify-center">
        View Agent
      </Link>
    </Card>
  );
}
