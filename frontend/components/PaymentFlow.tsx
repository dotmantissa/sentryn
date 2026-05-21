"use client";

import { useEffect, useState } from "react";

export function PaymentFlow({
  payment
}: {
  payment?: { from: string; to: string; amount: string; txHash: string } | null;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!payment) {
      return;
    }
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, [payment]);

  if (!payment || !visible) {
    return null;
  }

  return (
    <div className="mb-4 rounded-3xl border border-signal/20 bg-signal/10 p-4">
      <div className="flex items-center justify-between text-sm">
        <span>{payment.from}</span>
        <span className="animate-pulse">💲 {payment.amount}</span>
        <span>{payment.to}</span>
      </div>
      <p className="mt-2 text-xs text-slate-500">{payment.txHash}</p>
    </div>
  );
}

