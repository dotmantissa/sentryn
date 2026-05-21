"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useAgentFeed } from "../../hooks/useAgentFeed";
import type { ActivityEvent } from "../../lib/mock";
import { timeAgo, truncateAddress } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { PaymentFlash } from "./PaymentFlash";

const explorerUrl = process.env.NEXT_PUBLIC_ARC_EXPLORER_URL || "https://testnet.arcscan.app";

const FeedEntry = memo(function FeedEntry({ event }: { event: ActivityEvent }) {
  if (event.type === "BALANCE") {
    return (
      <div className="feed-item balance animate-slide-in items-center justify-between">
        <span className="text-[var(--text-muted)]">Balance {event.balance} · Remaining {event.remaining}</span>
        <span className="text-[11px] text-[var(--text-faint)]">{timeAgo(event.timestamp)}</span>
      </div>
    );
  }

  const variantMap = {
    REASONING: "reasoning",
    TOOL_CALL: "tool",
    TOOL_RESULT: "tool",
    PAYMENT: "payment",
    COMPLETE: "complete",
    ERROR: "error"
  } as const;

  const variant = variantMap[event.type];

  return (
    <div className={`feed-item ${variant} animate-slide-in`}>
      <div className="mt-[3px] h-2.5 w-2.5 rounded-full bg-current opacity-65" />
      <div className="min-w-0 flex-1">
        {event.type === "REASONING" ? <div className="italic text-[var(--text)]">{event.content}</div> : null}
        {event.type === "TOOL_CALL" ? <details><summary className="mono cursor-pointer text-[12px] font-medium">{event.tool}</summary><pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-[11px] text-[var(--text-muted)]">{JSON.stringify(event.parameters, null, 2)}</pre></details> : null}
        {event.type === "TOOL_RESULT" ? <details><summary className="mono cursor-pointer text-[12px] font-medium">{event.tool} result</summary><pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-[11px] text-[var(--text-muted)]">{JSON.stringify(event.result, null, 2)}</pre></details> : null}
        {event.type === "PAYMENT" ? (
          <div>
            <div className="font-medium text-[#1F6B46]">Paid {event.amount} USDC to {event.serviceId}</div>
            {event.txHash ? <a className="mono text-[11px] underline" href={`${explorerUrl}/tx/${event.txHash}`} target="_blank">{truncateAddress(event.txHash, 10, 6)}</a> : null}
          </div>
        ) : null}
        {event.type === "COMPLETE" ? <div><div className="text-[15px] font-semibold text-[var(--accent)]">{event.summary}</div><div className="text-[12px] text-[var(--text-muted)]">Total spend {event.totalSpent} USDC</div></div> : null}
        {event.type === "ERROR" ? <div className="text-[#C0392B]">{event.message}</div> : null}
      </div>
      <span className="whitespace-nowrap text-[11px] text-[var(--text-faint)]">{timeAgo(event.timestamp)}</span>
    </div>
  );
});

export function ActivityFeed({ agentId }: { agentId: string }) {
  const { events, isConnected, isPaused, pendingCount, pause, resume } = useAgentFeed(agentId);
  const [showJump, setShowJump] = useState(false);
  const [flash, setFlash] = useState<{ amount: string; service: string } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const latest = events[events.length - 1];
    if (latest?.type === "PAYMENT") {
      setFlash({ amount: latest.amount || "0.00", service: latest.serviceId || "service" });
    }
    if (!showJump) {
      containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [events, showJump]);

  const paymentCount = useMemo(() => events.filter((event) => event.type === "PAYMENT").length, [events]);

  return (
    <Card className="relative p-5">
      {flash ? <PaymentFlash amount={flash.amount} service={flash.service} /> : null}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-[20px] font-semibold tracking-[-0.03em]">Live Activity</h3>
          <div className="mt-1 flex items-center gap-2 text-[12px] text-[var(--text-faint)]">
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--accent-mid)]" />
            {isConnected ? "Live" : "Offline"}
            <span>· {paymentCount} payments</span>
          </div>
        </div>
        <Button variant="ghost" className="px-3 py-2 text-[12px]" onClick={isPaused ? resume : pause}>
          {isPaused ? `Resume${pendingCount ? ` (${pendingCount})` : ""}` : "Pause"}
        </Button>
      </div>
      <div
        ref={containerRef}
        onScroll={(event) => {
          const node = event.currentTarget;
          setShowJump(node.scrollTop + node.clientHeight < node.scrollHeight - 80);
        }}
        className="max-h-[660px] overflow-y-auto pr-1"
      >
        {events.map((event, index) => <FeedEntry key={`${event.timestamp}-${index}`} event={event} />)}
      </div>
      {showJump ? (
        <button
          className="absolute bottom-4 right-4 rounded-full bg-[var(--cta)] px-3 py-2 text-[12px] text-white"
          onClick={() => containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth" })}
        >
          ↓ New events
        </button>
      ) : null}
    </Card>
  );
}
