export type AgentStatus = "IDLE" | "RUNNING" | "PAUSED" | "COMPLETED" | "BUDGET_EXHAUSTED";

export interface Agent {
  id: string;
  name: string;
  walletId: string;
  walletAddress: string;
  budgetCeiling: number;
  taskDescription: string;
  status: AgentStatus;
  createdAt: string;
  spent: number;
  transactions?: Transaction[];
}

export interface Transaction {
  id: string;
  agentId: string;
  serviceId: string;
  amount: number;
  txType: string;
  txHash: string;
  createdAt: string;
}

export interface ServiceListing {
  id: string;
  serviceId: string;
  name: string;
  description: string;
  endpointURL: string;
  pricingModel: "PerCall" | "PerSecond" | "FlatFee" | "PerMB";
  unitPrice: number;
  providerAddress: string;
  totalRevenue: number;
  active: boolean;
}

export interface ActivityEvent {
  type: "REASONING" | "TOOL_CALL" | "TOOL_RESULT" | "PAYMENT" | "BALANCE" | "COMPLETE" | "ERROR";
  agentId: string;
  agentName?: string;
  content?: string;
  tool?: string;
  parameters?: unknown;
  result?: unknown;
  serviceId?: string;
  amount?: string;
  txHash?: string;
  balance?: string;
  spent?: string;
  remaining?: string;
  summary?: string;
  totalSpent?: string;
  message?: string;
  timestamp: number;
}

const now = Date.now();

export const mockAgents: Agent[] = [
  {
    id: "agent-marketwatch-1",
    name: "MarketWatch-1",
    walletId: "wallet_marketwatch_1",
    walletAddress: "0x4f3a89202ec50f30d4ff90c31d12ba12c2b9f21d",
    budgetCeiling: 5,
    taskDescription: "Monitor competitor pricing for 5 products and write a daily summary report. Stay under budget.",
    status: "RUNNING",
    createdAt: new Date(now - 1000 * 60 * 90).toISOString(),
    spent: 1.76
  },
  {
    id: "agent-storage-2",
    name: "StoragePilot",
    walletId: "wallet_storage_2",
    walletAddress: "0x98fd6d0b24822c3184614d8449fe5b1ac0af27cd",
    budgetCeiling: 8,
    taskDescription: "Store processed pricing snapshots and maintain a searchable archive.",
    status: "IDLE",
    createdAt: new Date(now - 1000 * 60 * 220).toISOString(),
    spent: 0.84
  },
  {
    id: "agent-research-3",
    name: "ResearchLedger",
    walletId: "wallet_research_3",
    walletAddress: "0x7612ff7b97c9d5032abdb79919465b2516202c88",
    budgetCeiling: 12,
    taskDescription: "Benchmark paid data sources and score them by cost, freshness, and reliability.",
    status: "COMPLETED",
    createdAt: new Date(now - 1000 * 60 * 500).toISOString(),
    spent: 4.12
  }
];

export const mockListings: ServiceListing[] = [
  {
    id: "service-pricing",
    serviceId: "service-pricing",
    name: "Competitor Price Feed",
    description: "Returns competitor price snapshots by SKU and region, optimized for high-frequency polling.",
    endpointURL: "/api/demo/pricing/call",
    pricingModel: "PerCall",
    unitPrice: 0.002,
    providerAddress: "0x4f3a89202ec50f30d4ff90c31d12ba12c2b9f21d",
    totalRevenue: 84.2,
    active: true
  },
  {
    id: "service-report",
    serviceId: "service-report",
    name: "AI Report Generator",
    description: "Turns raw market data into polished markdown or executive summary reports.",
    endpointURL: "/api/demo/report/purchase",
    pricingModel: "FlatFee",
    unitPrice: 0.5,
    providerAddress: "0x231ab828803db4a0d02f25d25ed592e531a30f21",
    totalRevenue: 46.4,
    active: true
  },
  {
    id: "service-storage",
    serviceId: "service-storage",
    name: "Decentralized Storage",
    description: "Stores lightweight JSON and markdown artifacts with metered usage pricing.",
    endpointURL: "/api/demo/storage/store",
    pricingModel: "PerMB",
    unitPrice: 0.001,
    providerAddress: "0xbb1d73bb138e8ef3c118719810140c66f67d7442",
    totalRevenue: 13.8,
    active: true
  }
];

export const mockTransactions: Transaction[] = [
  { id: "tx1", agentId: "agent-marketwatch-1", serviceId: "service-pricing", amount: 0.006, txType: "nanopayment", txHash: "0x63e3c152eef9ad5330f5f7bde0acacfb8a6e0f759d0b5cd5cbd0d8c2d062a5df", createdAt: new Date(now - 1000 * 25).toISOString() },
  { id: "tx2", agentId: "agent-marketwatch-1", serviceId: "service-report", amount: 0.5, txType: "escrow", txHash: "0xb5ecf9507d8188b460626a5a5a331a2bd77ba49ed38410063ae7548fc0f1616d", createdAt: new Date(now - 1000 * 18).toISOString() },
  { id: "tx3", agentId: "agent-storage-2", serviceId: "service-storage", amount: 0.12, txType: "nanopayment", txHash: "0xf13d9a2a7aa1f71e2a2ba30bacee12e20182d414f32d985d2aa28151937b39c8", createdAt: new Date(now - 1000 * 320).toISOString() }
];

const marketwatchEvents: Omit<ActivityEvent, "timestamp">[] = [
  { type: "REASONING", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", content: "Budget allows three low-cost price checks before report generation." },
  { type: "TOOL_CALL", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "discoverServices", parameters: { query: "pricing data" } },
  { type: "TOOL_RESULT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "discoverServices", result: [{ serviceId: "service-pricing", unitPrice: "0.002" }, { serviceId: "service-report", unitPrice: "0.50" }] },
  { type: "PAYMENT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", serviceId: "service-pricing", amount: "0.002", txHash: mockTransactions[0].txHash },
  { type: "REASONING", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", content: "Pricing feed is within threshold; buying three calls before requesting a summary." },
  { type: "PAYMENT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", serviceId: "service-pricing", amount: "0.004", txHash: mockTransactions[0].txHash },
  { type: "BALANCE", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", balance: "3.24", spent: "1.76", remaining: "3.24" },
  { type: "TOOL_CALL", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "escrowPurchase", parameters: { serviceId: "service-report", deliverable: "daily report" } },
  { type: "PAYMENT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", serviceId: "service-report", amount: "0.500", txHash: mockTransactions[1].txHash },
  { type: "COMPLETE", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", summary: "Collected fresh price data, generated a summary report, and recorded all spend onchain.", totalSpent: "1.760" }
];

export function buildMockActivity(agentId: string) {
  const seed = marketwatchEvents.map((event, index) => ({
    ...event,
    agentId,
    timestamp: now - (marketwatchEvents.length - index) * 4000
  }));
  return seed;
}

export const mockStats = {
  activeAgents: 3,
  totalAgents: 3,
  totalSpent: 1.76,
  apiCalls: 47,
  onchainTxns: 12481
};
