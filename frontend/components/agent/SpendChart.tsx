"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ActivityEvent } from "../../lib/mock";

export function SpendChart({ events, height = 160 }: { events: ActivityEvent[]; height?: number }) {
  let total = 0;
  const data = events
    .filter((event) => event.type === "PAYMENT")
    .map((event) => {
      total += Number(event.amount || 0);
      return {
        time: new Date(event.timestamp).toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }),
        cumulative: Number(total.toFixed(3))
      };
    });

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[18px] font-semibold">Spend Over Time</h3>
        <span className="text-[12px] text-[var(--text-faint)]">live</span>
      </div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="spendGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(77,154,120,0.25)" />
                <stop offset="100%" stopColor="rgba(77,154,120,0)" />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "var(--text-faint)", fontSize: 11 }} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: "white", border: "1px solid var(--border-card)", borderRadius: 12 }} />
            <Area type="monotone" dataKey="cumulative" stroke="#4D9A78" fill="url(#spendGradient)" strokeWidth={1.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
