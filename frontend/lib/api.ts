import { MOCK_AGENTS, MOCK_LISTINGS, MOCK_TRANSACTIONS } from "./mock";
import type { Agent, ServiceListing, ActivityEvent } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://sentryn.vercel.app";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

async function getJson<T>(path: string, fallback: T): Promise<T> {
  if (USE_MOCK) return fallback;
  try {
    const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });
    if (!response.ok) return fallback;
    return await response.json();
  } catch {
    return fallback;
  }
}

export async function fetchAgents(): Promise<Agent[]> {
  const agents = await getJson<Agent[]>("/api/agents", MOCK_AGENTS);
  return agents.map((agent) => ({
    ...agent,
    transactions: MOCK_TRANSACTIONS.filter((tx) => tx.agentId === agent.id)
  }));
}

export async function fetchAgent(id: string): Promise<Agent | null> {
  if (USE_MOCK) {
    const agent = MOCK_AGENTS.find((item) => item.id === id);
    return agent ? { ...agent, transactions: MOCK_TRANSACTIONS.filter((tx) => tx.agentId === id) } : null;
  }
  try {
    const response = await fetch(`${API_URL}/api/agents/${id}`, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    const agent = MOCK_AGENTS.find((item) => item.id === id);
    return agent ? { ...agent, transactions: MOCK_TRANSACTIONS.filter((tx) => tx.agentId === id) } : null;
  }
}

export async function fetchStats() {
  return getJson("/api/stats", { activeAgents: 3, totalAgents: 3, totalSpent: 1.76, apiCalls: 47, onchainTxns: 12481 });
}

export async function fetchMarketplace(): Promise<ServiceListing[]> {
  return getJson<ServiceListing[]>("/api/marketplace", MOCK_LISTINGS);
}

export async function fetchActivity(agentId: string): Promise<ActivityEvent[]> {
  const fallback = MOCK_AGENTS.find((a) => a.id === agentId) ? MOCK_TRANSACTIONS.filter(() => true).map((_, index) => ({
    type: index % 2 === 0 ? "REASONING" : "PAYMENT",
    agentId,
    content: "Mock activity",
    amount: "0.002",
    timestamp: Date.now() - index * 4000
  })) as ActivityEvent[] : [];
  return getJson<ActivityEvent[]>(`/api/tasks/${agentId}/history`, fallback);
}
