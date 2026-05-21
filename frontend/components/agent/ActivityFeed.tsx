"use client";

import { useEffect, useRef, useState } from "react";
import { S } from "../../lib/styles";
import { useAgentFeed } from "../../hooks/useAgentFeed";
import { FeedItem } from "./FeedItem";

export function ActivityFeed({ agentId }: { agentId: string }) {
  const { events, isConnected, isPaused, pendingCount, pause, resume } = useAgentFeed(agentId);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showChip, setShowChip] = useState(false);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node || isPaused) return;
    const nearBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 80;
    if (nearBottom) node.scrollTop = node.scrollHeight;
    else setShowChip(true);
  }, [events, isPaused]);

  return (
    <div style={{ ...S.card, display: "flex", flexDirection: "column", height: "100%", minHeight: 600 }}>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>Live Activity</span>
          {isPaused ? <span style={{ fontSize: 12, color: "var(--text-muted)" }}>⏸ Paused · {pendingCount} queued</span> : <span style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, color: "var(--text-muted)" }}><span className="live-pulse">●</span>{isConnected ? "Live" : "Offline"}</span>}
        </div>
        <button onClick={isPaused ? resume : pause} style={S.btnSmGhost}>{isPaused ? "Resume" : "Pause"}</button>
      </div>
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: 12 }}>
        {events.map((event, index) => <FeedItem key={`${event.timestamp}-${index}`} event={event} />)}
        {showChip && pendingCount > 0 ? (
          <div style={{ position: "sticky", bottom: 8, margin: "0 auto", width: "fit-content", background: "var(--cta)", color: "#fff", borderRadius: 20, padding: "6px 14px", fontSize: 12, cursor: "pointer" }} onClick={() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); resume(); setShowChip(false); }}>
            ↓ {pendingCount} new events
          </div>
        ) : null}
      </div>
    </div>
  );
}
