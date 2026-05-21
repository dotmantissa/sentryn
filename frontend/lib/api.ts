import { buildMockActivity, mockAgents, mockListings, mockStats, mockTransactions, type ActivityEvent, type Agent, type ServiceListing } from "./mock";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";
const useMock = process.env.NEXT_PUBLIC_USE_MOCK === "true";

async function getJson<T>(path: string, fallback: T): Promise<T> {
  if (useMock) return fallback;
  try {
    const response = await fetch(`${baseUrl}${path}`, { cache: "no-store" });
    if (!response.ok) return fallback;
    return await response.json();
  } catch {
    return fallback;
  }
}

export async function fetchAgents(): Promise<Agent[]> {
  const agents = await getJson<Agent[]>("/api/agents", mockAgents);
  return agents.map((agent) => ({
    ...agent,
    transactions: mockTransactions.filter((tx) => tx.agentId === agent.id)
  }));
}

export async function fetchAgent(id: string): Promise<Agent | null> {
  if (useMock) {
    const agent = mockAgents.find((item) => item.id === id);
    return agent ? { ...agent, transactions: mockTransactions.filter((tx) => tx.agentId === id) } : null;
  }
  try {
    const response = await fetch(`${baseUrl}/api/agents/${id}`, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    const agent = mockAgents.find((item) => item.id === id);
    return agent ? { ...agent, transactions: mockTransactions.filter((tx) => tx.agentId === id) } : null;
  }
}

export async function fetchStats() {
  return getJson("/api/stats", mockStats);
}

export async function fetchMarketplace(): Promise<ServiceListing[]> {
  const listings = await getJson<ServiceListing[] | Array<Record<string, unknown>>>("/api/marketplace", mockListings);
  return listings.map((listing) => ({
    id: String((listing as { id?: string; serviceId?: string }).id || (listing as { serviceId?: string }).serviceId || ""),
    serviceId: String((listing as { serviceId?: string; id?: string }).serviceId || (listing as { id?: string }).id || ""),
    name: String((listing as { name?: string }).name || ""),
    description: String((listing as { description?: string }).description || ""),
    endpointURL: String((listing as { endpointURL?: string }).endpointURL || ""),
    pricingModel: ((listing as { pricingModel?: ServiceListing["pricingModel"] }).pricingModel || "PerCall"),
    unitPrice: Number((listing as { unitPrice?: number | string }).unitPrice || 0),
    providerAddress: String((listing as { providerAddress?: string; provider?: string }).providerAddress || (listing as { provider?: string }).provider || ""),
    totalRevenue: Number((listing as { totalRevenue?: number | string }).totalRevenue || 0),
    active: Boolean((listing as { active?: boolean }).active ?? true)
  }));
}

export async function fetchActivity(agentId: string): Promise<ActivityEvent[]> {
  if (useMock) return buildMockActivity(agentId);
  const fallback = buildMockActivity(agentId);
  try {
    const response = await fetch(`${baseUrl}/api/tasks/${agentId}/history`, { cache: "no-store" });
    if (!response.ok) return fallback;
    const data = await response.json() as { activities?: ActivityEvent[] };
    return data.activities || fallback;
  } catch {
    return fallback;
  }
}

export async function fetchWalletBalance(agentId: string) {
  if (useMock) {
    const agent = mockAgents.find((item) => item.id === agentId);
    const spent = agent?.spent || 0;
    const balance = (agent?.budgetCeiling || 0) - spent;
    return {
      balance: balance.toFixed(2),
      spent: spent.toFixed(2),
      remaining: balance.toFixed(2),
      percentUsed: agent ? (spent / agent.budgetCeiling) * 100 : 0
    };
  }
  try {
    const response = await fetch(`${baseUrl}/api/wallets/${agentId}/balance`, { cache: "no-store" });
    if (!response.ok) throw new Error("Wallet fetch failed");
    return await response.json() as { balance: string; spent: string; remaining: string; percentUsed?: number };
  } catch {
    return fetchWalletBalance(agentId);
  }
}

export async function createAgent(input: { name: string; taskDescription: string; budgetCeiling: number; autoFundAmount?: number }) {
  if (useMock) {
    return { agent: mockAgents[0] };
  }
  const response = await fetch(`${baseUrl}/api/agents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  return response.json();
}

export async function runAgent(agentId: string) {
  const url = useMock ? `${baseUrl}/api/agents/${agentId}/run` : `${baseUrl}/api/tasks/${agentId}/run`;
  try {
    const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
    return await response.json();
  } catch {
    return { ok: true };
  }
}
