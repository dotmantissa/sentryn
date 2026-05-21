"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
import { startMockFeed } from "../lib/mock";
import type { ActivityEvent } from "../lib/types";

const MAX_EVENTS = 200;

export function useAgentFeed(agentId: string) {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pendingRef = useRef<ActivityEvent[]>([]);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
      setIsConnected(true);
      return startMockFeed(agentId, (event) => {
        if (isPaused) pendingRef.current.push(event);
        else setEvents((prev) => [...prev.slice(-MAX_EVENTS + 1), event]);
      });
    }

    const socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000");
    socketRef.current = socket;
    socket.on("connect", () => setIsConnected(true));
    socket.on("disconnect", () => setIsConnected(false));
    socket.emit("join", `agent:${agentId}`);
    const eventTypes = ["REASONING", "TOOL_CALL", "TOOL_RESULT", "PAYMENT", "BALANCE", "COMPLETE", "ERROR"];
    eventTypes.forEach((type) => {
      socket.on(type, (event: ActivityEvent) => {
        if (isPaused) pendingRef.current.push(event);
        else setEvents((prev) => [...prev.slice(-MAX_EVENTS + 1), event]);
      });
    });
    return () => { socket.disconnect(); };
  }, [agentId, isPaused]);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => {
    setIsPaused(false);
    setEvents((prev) => {
      const flushed = [...prev, ...pendingRef.current].slice(-MAX_EVENTS);
      pendingRef.current = [];
      return flushed;
    });
  }, []);

  return { events, isConnected, isPaused, pendingCount: pendingRef.current.length, pause, resume };
}
