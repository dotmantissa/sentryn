"use client";

import { useAgentBalance } from "../../hooks/useAgentBalance";
import { formatUSDC } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Skeleton } from "../ui/Skeleton";
import { BudgetBar } from "./BudgetBar";

export function WalletBalance({ agentId, walletAddress }: { agentId: string; walletAddress?: string }) {
  const { balance, spent, remaining, percentUsed, isLoading } = useAgentBalance(agentId);

  if (isLoading) {
    return (
      <Card className="p-5">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="mt-4 h-10 w-32" />
        <Skeleton className="mt-5 h-3 w-full" />
      </Card>
    );
  }

  const remainingPercent = Math.max(0, 100 - percentUsed);

  return (
    <Card className="p-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <div className="text-[12px] uppercase tracking-[0.08em] text-[var(--text-faint)]">USDC Balance</div>
          <div className="mt-2 text-[34px] font-semibold tracking-[-0.02em]">{formatUSDC(balance)}</div>
        </div>
        <div>
          <div className="text-[12px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Budget Used</div>
          <div className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">{spent} / {Number(spent) + Number(remaining) > 0 ? (Number(spent) + Number(remaining)).toFixed(2) : "0.00"}</div>
        </div>
      </div>
      <div className="mt-6">
        <BudgetBar spent={Number(spent)} budget={Number(spent) + Number(remaining)} />
      </div>
      <div className="mt-3 text-[12px] text-[var(--text-muted)]">{Math.round(remainingPercent)}% budget remaining</div>
      {remainingPercent < 15 ? <div className="mt-3 text-[12px] font-medium text-[#C0392B]">Low balance warning</div> : null}
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="ghost">Fund Wallet</Button>
        {walletAddress ? <Button href={`https://testnet.arcscan.app/address/${walletAddress}`} variant="ghost">View on Arc Explorer</Button> : null}
      </div>
    </Card>
  );
}
