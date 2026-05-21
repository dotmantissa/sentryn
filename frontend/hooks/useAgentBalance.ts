"use client";

import { useEffect, useState } from "react";

export function useAgentBalance(walletId: string) {
  const [state, setState] = useState({
    balance: "0.00",
    spent: "0.00",
    remaining: "0.00",
    percentUsed: 0,
    isLoading: true
  });

  useEffect(() => {
    if (!walletId) return;
    let active = true;

    const load = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ""}/api/wallets/${walletId}/balance`);
        const data = await response.json();
        if (!active) return;
        setState({
          balance: data?.balance ?? "0.00",
          spent: data?.spent ?? "0.00",
          remaining: data?.remaining ?? "0.00",
          percentUsed: data?.percentUsed ?? 0,
          isLoading: false
        });
      } catch {
        if (!active) return;
        setState((current) => ({ ...current, isLoading: false }));
      }
    };

    void load();
    const interval = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [walletId]);

  return {
    balance: state.balance,
    spent: state.spent,
    remaining: state.remaining,
    percentUsed: state.percentUsed,
    isLoading: state.isLoading
  };
}
