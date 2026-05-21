"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { fetchActivity } from "../lib/api";
import { buildMockActivity, type ActivityEvent } from "../lib/mock";
import { getSocket } from "../lib/socket";

export function useAgentFeed(agentId: string) {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [isConnected, setIsConnected] = useState(process.env.NEXT_PUBLIC_USE_MOCK === "true");
  const [isPaused, setIsPaused] = useState(false);
  const pendingRef = useRef<ActivityEvent[]>([]);
  const mockTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let active = true;
    void fetchActivity(agentId).then((history) => {
      if (active) setEvents(history.slice(-200));
    });

    if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
      const script = buildMockActivity(agentId);
      let index = 0;
      mockTimer.current = setInterval(() => {
        const event = { ...script[index % script.length], timestamp: Date.now() };
        index += 1;
        if (isPaused) {
          pendingRef.current.push(event);
          setPendingCount(pendingRef.current.length);
        } else {
          setEvents((current) => [...current.slice(-199), event]);
        }
      }, 1500);
      return () => {
        active = false;
        if (mockTimer.current) clearInterval(mockTimer.current);
      };
    }

    const socket = getSocket();
    if (!socket) return;
    socket.emit("join-agent", agentId);
    socket.on("connect", () => setIsConnected(true));
    socket.on("disconnect", () => setIsConnected(false));
    socket.on("activity", (event: ActivityEvent) => {
      if (event.agentId !== agentId) return;
      if (isPaused) {
        pendingRef.current.push(event);
        setPendingCount(pendingRef.current.length);
        return;
      }
      setEvents((current) => [...current.slice(-199), event]);
    });

    return () => {
      active = false;
      socket.emit("leave-agent", agentId);
      socket.off("activity");
    };
  }, [agentId, isPaused]);

  const controls = useMemo(() => ({
    pause: () => setIsPaused(true),
    resume: () => {
      setIsPaused(false);
      if (pendingRef.current.length) {
        setEvents((current) => [...current, ...pendingRef.current].slice(-200));
        pendingRef.current = [];
        setPendingCount(0);
      }
    }
  }), []);

  return {
    events,
    isConnected,
    isPaused,
    pendingCount,
    pause: controls.pause,
    resume: controls.resume
  };
}
