"use client";

import { useEffect, useState } from "react";

export function PaymentFlash({ amount, service }: { amount: string; service: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;
  return (
    <div className="animate-slide-in mb-4 overflow-hidden rounded-[12px] border border-[var(--border-card)] bg-white px-4 py-3">
      <div className="mb-2 flex items-center justify-between text-[12px] text-[var(--text-muted)]">
        <span>Wallet</span>
        <span>{service}</span>
      </div>
      <div className="relative h-[6px] rounded-full bg-[var(--accent-light)]">
        <div className="absolute left-0 top-0 h-[6px] w-full animate-pulse rounded-full bg-[var(--accent-mid)]" />
      </div>
      <div className="mt-2 text-[13px] font-medium text-[var(--accent)]">{amount} USDC streamed</div>
    </div>
  );
}
