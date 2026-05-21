"use client";

import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";

type EventItem =
  | { type: "REASONING"; content: string; timestamp: number }
  | { type: "TOOL_CALL"; tool: string; parameters: unknown; timestamp: number }
  | { type: "TOOL_RESULT"; tool: string; result: unknown; timestamp: number }
  | { type: "PAYMENT"; serviceId: string; amount: string; txHash: string; timestamp: number }
  | { type: "BALANCE"; balance: string; spent: string; remaining: string; timestamp: number }
  | { type: "COMPLETE"; summary: string; totalSpent: string; timestamp: number }
  | { type: "ERROR"; message: string; timestamp: number };

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";
const explorerUrl = process.env.NEXT_PUBLIC_ARC_EXPLORER_URL || "https://testnet.arcscan.app";

export function ActivityFeed({ agentId }: { agentId: string }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    async function loadHistory() {
      const response = await fetch(`${backendUrl}/api/tasks/${agentId}/history`);
      if (!response.ok) {
        return;
      }
      const data = await response.json();
      if (mounted) {
        setEvents(data.activities || []);
      }
    }

    void loadHistory();
    const socket: Socket = io(backendUrl);
    socket.emit("join-agent", agentId);
    socket.on("activity", (event: EventItem) => {
      setEvents((current) => [...current.slice(-99), event]);
    });

    const poll = setInterval(loadHistory, 5000);

    return () => {
      mounted = false;
      clearInterval(poll);
      socket.disconnect();
    };
  }, [agentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [events]);

  return (
    <div className="rounded-[28px] border border-white/60 bg-white/70 p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Activity Feed</h2>
        <span className="text-sm text-slate-500">{events.length} events</span>
      </div>
      <div className="max-h-[32rem] space-y-3 overflow-y-auto pr-2">
        {events.map((event, index) => (
          <div key={`${event.timestamp}-${index}`} className="rounded-2xl border-l-4 bg-slate-50 p-4 shadow-sm transition">
            {event.type === "REASONING" ? <div className="border-ocean text-ocean italic">{event.content}</div> : null}
            {event.type === "TOOL_CALL" ? <div className="border-purple-500"><strong>{event.tool}</strong> <code>{JSON.stringify(event.parameters)}</code></div> : null}
            {event.type === "TOOL_RESULT" ? <div className="border-slate-400"><pre className="overflow-x-auto text-xs">{JSON.stringify(event.result, null, 2)}</pre></div> : null}
            {event.type === "PAYMENT" ? (
              <div className="border-signal text-signal">
                Paid {event.amount} USDC to {event.serviceId.slice(0, 10)}...{" "}
                <a className="underline" href={`${explorerUrl}/tx/${event.txHash}`} target="_blank">tx</a>
              </div>
            ) : null}
            {event.type === "BALANCE" ? <div className="border-amber-500">Balance {event.balance} / Remaining {event.remaining}</div> : null}
            {event.type === "COMPLETE" ? <div className="border-signal text-signal"><strong>Complete.</strong> {event.summary} Total spend {event.totalSpent} USDC.</div> : null}
            {event.type === "ERROR" ? <div className="border-alert text-alert">{event.message}</div> : null}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
