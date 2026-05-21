"use client";

import { useEffect, useState } from "react";
import { fetchWalletBalance } from "../lib/api";

export function useAgentBalance(agentId: string) {
  const [state, setState] = useState({
    balance: "0.00",
    spent: "0.00",
    remaining: "0.00",
    percentUsed: 0,
    isLoading: true
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      const data = await fetchWalletBalance(agentId);
      if (!active) return;
      const spent = Number(data.spent || 0);
      const remaining = Number(data.remaining || 0);
      const total = spent + remaining;
      setState({
        balance: data.balance,
        spent: data.spent,
        remaining: data.remaining,
        percentUsed: data.percentUsed ?? (total > 0 ? (spent / total) * 100 : 0),
        isLoading: false
      });
    };

    void load();
    const interval = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [agentId]);

  return state;
}
