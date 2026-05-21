"use client";

import { useEffect, useState } from "react";
import { S } from "../../lib/styles";
import type { ActivityEvent } from "../../lib/types";
import { timeAgo } from "../../lib/utils";

export function FeedItem({ event }: { event: ActivityEvent }) {
  const [label, setLabel] = useState(timeAgo(event.timestamp));
  useEffect(() => {
    const id = setInterval(() => setLabel(timeAgo(event.timestamp)), 1000);
    return () => clearInterval(id);
  }, [event.timestamp]);

  const kind = event.type === "REASONING" ? "reasoning" : event.type === "TOOL_CALL" || event.type === "TOOL_RESULT" ? "tool" : event.type === "PAYMENT" ? "payment" : event.type === "COMPLETE" ? "complete" : event.type === "ERROR" ? "error" : "balance";
  const dot = kind === "reasoning" ? "#5B9FD4" : kind === "tool" ? "#9B72CF" : kind === "payment" ? "#4CAF82" : kind === "complete" ? "#2D6A4F" : kind === "error" ? "#E57373" : "var(--text-faint)";

  return (
    <div className="animate-slideIn" style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 10px", borderRadius: 8, marginBottom: 5, ...(S.feed[kind] as React.CSSProperties) }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, marginTop: 3, background: dot }} />
      <div style={{ flex: 1, fontSize: 13 }}>
        {event.type === "REASONING" ? <div style={{ fontStyle: "italic", color: "var(--text)" }}>{event.content}</div> : null}
        {event.type === "TOOL_CALL" ? <div><code style={{ fontFamily: "monospace", background: "rgba(0,0,0,.05)", padding: "1px 4px", borderRadius: 3 }}>{event.tool}</code> → {JSON.stringify(event.parameters)}</div> : null}
        {event.type === "TOOL_RESULT" ? <details><summary>Result</summary><pre style={{ fontFamily: "monospace", fontSize: 11, overflow: "auto" }}>{JSON.stringify(event.result, null, 2)}</pre></details> : null}
        {event.type === "PAYMENT" ? <div>Paid <strong style={{ color: "#1F6B46" }}>{event.amount}</strong> · {event.serviceId} · <a href="#">{event.txHash?.slice(0, 10)}</a></div> : null}
        {event.type === "BALANCE" ? <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Balance {event.balance} · Remaining {event.remaining}</div> : null}
        {event.type === "COMPLETE" ? <div style={{ fontSize: 14, fontWeight: 500 }}>{event.summary} <span style={{ marginLeft: 8, fontSize: 12, color: "var(--text-muted)" }}>{event.totalSpent} USDC</span></div> : null}
        {event.type === "ERROR" ? <div style={{ color: "#C0392B", fontWeight: 500 }}>{event.message}</div> : null}
      </div>
      <span style={{ fontSize: 10.5, color: "var(--text-faint)", flexShrink: 0, marginTop: 1 }}>{label}</span>
    </div>
  );
}
