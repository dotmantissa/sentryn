"use client";

import { useEffect, useState } from "react";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";

export function WalletBalance({ agentId }: { agentId: string }) {
  const [balance, setBalance] = useState({ balance: "0", spent: "0", remaining: "0" });

  useEffect(() => {
    let active = true;
    async function load() {
      const response = await fetch(`${backendUrl}/api/wallets/${agentId}/balance`);
      if (!response.ok) {
        return;
      }
      const data = await response.json();
      if (active) {
        setBalance(data);
      }
    }
    void load();
    const interval = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [agentId]);

  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm">
      <p className="text-sm text-slate-500">Wallet balance</p>
      <p className="mt-2 text-3xl font-semibold">{balance.balance} USDC</p>
      <p className="mt-2 text-sm text-slate-500">Spent {balance.spent} / Remaining {balance.remaining}</p>
    </div>
  );
}
