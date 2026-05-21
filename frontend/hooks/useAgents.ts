"use client";

import { useEffect, useState } from "react";
import { fetchAgents } from "../lib/api";
import type { Agent } from "../lib/types";

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  useEffect(() => {
    void fetchAgents().then(setAgents);
  }, []);
  return agents;
}
