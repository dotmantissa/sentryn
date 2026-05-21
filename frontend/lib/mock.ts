import type { ActivityEvent, Agent, ServiceListing, Transaction } from "./types";

const now = Date.now();

export const MOCK_AGENTS: Agent[] = [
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

export const MOCK_LISTINGS: ServiceListing[] = [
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

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "tx1", agentId: "agent-marketwatch-1", serviceId: "service-pricing", amount: 0.006, txType: "nanopayment", txHash: "0x63e3c152eef9ad5330f5f7bde0acacfb8a6e0f759d0b5cd5cbd0d8c2d062a5df", createdAt: new Date(now - 1000 * 25).toISOString() },
  { id: "tx2", agentId: "agent-marketwatch-1", serviceId: "service-report", amount: 0.5, txType: "escrow", txHash: "0xb5ecf9507d8188b460626a5a5a331a2bd77ba49ed38410063ae7548fc0f1616d", createdAt: new Date(now - 1000 * 18).toISOString() },
  { id: "tx3", agentId: "agent-storage-2", serviceId: "service-storage", amount: 0.12, txType: "nanopayment", txHash: "0xf13d9a2a7aa1f71e2a2ba30bacee12e20182d414f32d985d2aa28151937b39c8", createdAt: new Date(now - 1000 * 320).toISOString() }
];

const script: Omit<ActivityEvent, "timestamp">[] = [
  { type: "REASONING", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", content: "Evaluating pricing data service — $0.002/call fits within budget" },
  { type: "TOOL_CALL", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "nanopay", parameters: { service: "Competitor Price Feed", calls: 5 } },
  { type: "TOOL_RESULT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "nanopay", result: { status: "settled" } },
  { type: "REASONING", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", content: "Sufficient data collected. Opening escrow for report generation" },
  { type: "TOOL_CALL", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "escrowPurchase", parameters: { service: "AI Report Generator" } },
  { type: "TOOL_RESULT", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", tool: "escrowPurchase", result: { status: "delivered" } },
  { type: "COMPLETE", agentId: "agent-marketwatch-1", agentName: "MarketWatch-1", summary: "Collected fresh pricing data and published a summary report.", totalSpent: "1.76" }
];

export function startMockFeed(agentId: string, onEvent: (event: ActivityEvent) => void) {
  let index = 0;
  const interval = setInterval(() => {
    const base = script[index % script.length];
    onEvent({ ...base, agentId, timestamp: Date.now() });
    index += 1;
  }, 3000);
  return () => clearInterval(interval);
}
