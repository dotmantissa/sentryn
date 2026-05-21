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
