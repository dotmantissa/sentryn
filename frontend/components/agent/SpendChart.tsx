"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { useAgentFeed } from "../../hooks/useAgentFeed";
import { S } from "../../lib/styles";

export function SpendChart({ agentId }: { agentId: string }) {
  const { events } = useAgentFeed(agentId);
  let cumulative = 0;
  const data = events.filter((event) => event.type === "PAYMENT").map((event) => {
    cumulative += parseFloat(event.amount || "0");
    return { t: new Date(event.timestamp).toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }), v: cumulative };
  });
  return (
    <div style={{ ...S.card, padding: 20 }}>
      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Spend Over Time</div>
      <div style={{ height: 160 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="spendGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(77,154,120,0.25)" />
                <stop offset="100%" stopColor="rgba(77,154,120,0)" />
              </linearGradient>
            </defs>
            <XAxis dataKey="t" tick={{ fontSize: 10, fill: "var(--text-faint)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#fff", border: "1px solid var(--border-card)", borderRadius: 8 }} />
            <Area type="monotone" dataKey="v" stroke="#4D9A78" strokeWidth={1.5} fill="url(#spendGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
