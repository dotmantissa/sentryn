"use client";

import { useAgentBalance } from "../../hooks/useAgentBalance";
import { S } from "../../lib/styles";
import { Button } from "../ui/Button";
import { BudgetBar } from "../ui/BudgetBar";
import { Skeleton } from "../ui/Skeleton";

export function WalletCard({ walletId, walletAddress, ceiling }: { walletId: string; walletAddress: string; ceiling: number }) {
  const { balance, spent, percentUsed, isLoading } = useAgentBalance(walletId);
  if (isLoading) return <div style={{ ...S.card, padding: 24 }}><Skeleton height={40} /><div style={{ height: 12 }} /><Skeleton height={5} /></div>;
  return (
    <div style={{ ...S.card, padding: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <div style={S.label}>USDC Balance</div>
          <div style={{ fontSize: 36, fontWeight: 700 }}>{balance}</div>
          <div style={{ fontSize: 12, color: "var(--text-faint)" }}>live</div>
        </div>
        <div>
          <div style={S.label}>Budget Used</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{spent} / {ceiling.toFixed(2)}</div>
          <div style={{ fontSize: 12, color: "var(--text-faint)" }}>{Math.round(percentUsed)}%</div>
        </div>
      </div>
      <div style={{ marginTop: 18 }}><BudgetBar spent={parseFloat(spent)} ceiling={ceiling} /></div>
      <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
        <Button variant="ghost">Fund Wallet</Button>
        <Button href={`https://testnet.arcscan.app/address/${walletAddress}`} variant="ghost">View on Arc Explorer ↗</Button>
      </div>
    </div>
  );
}
