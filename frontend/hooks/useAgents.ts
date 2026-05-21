"use client";

import { useEffect, useState } from "react";
import { fetchAgents } from "../lib/api";
import type { Agent } from "../lib/mock";

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void fetchAgents().then((data) => {
      if (!active) return;
      setAgents(data);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { agents, isLoading };
}
