import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { ActivityEvent } from "../events/activityEmitter.js";

export type AgentStatus = "IDLE" | "RUNNING" | "PAUSED" | "COMPLETED" | "BUDGET_EXHAUSTED";

export type AgentRecord = {
  id: string;
  name: string;
  ownerId: string;
  walletId: string;
  walletAddress: string;
  budgetCeiling: number;
  taskDescription: string;
  status: AgentStatus;
  createdAt: string;
  spent: number;
  metadataURI?: string;
};

export type TaskRecord = {
  id: string;
  agentId: string;
  description: string;
  status: "QUEUED" | "RUNNING" | "COMPLETED" | "FAILED";
  result?: string;
  iterations: number;
  startedAt?: string;
  completedAt?: string;
};

export type TransactionRecord = {
  id: string;
  agentId: string;
  serviceId: string;
  amount: number;
  txType: string;
  txHash: string;
  createdAt: string;
};

type StoreFile = {
  agents: AgentRecord[];
  tasks: TaskRecord[];
  transactions: Record<string, TransactionRecord[]>;
  activities: Record<string, ActivityEvent[]>;
};

const dataDir = process.env.VERCEL ? "/tmp" : path.join(process.cwd(), "data");
const storePath = process.env.STORE_PATH || path.join(dataDir, "store.json");

function ensureStore(): StoreFile {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(storePath)) {
    const initial: StoreFile = {
      agents: [],
      tasks: [],
      transactions: {},
      activities: {}
    };
    fs.writeFileSync(storePath, JSON.stringify(initial, null, 2));
    return initial;
  }

  return JSON.parse(fs.readFileSync(storePath, "utf8")) as StoreFile;
}

function writeStore(store: StoreFile) {
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
}

function readStore() {
  return ensureStore();
}

export const store = {
  listAgents() {
    return readStore().agents;
  },
  getAgent(id: string) {
    return readStore().agents.find((agent) => agent.id === id);
  },
  createAgent(input: Omit<AgentRecord, "createdAt" | "spent" | "status">) {
    const next: AgentRecord = {
      ...input,
      createdAt: new Date().toISOString(),
      spent: 0,
      status: "IDLE"
    };
    const current = readStore();
    current.agents.push(next);
    writeStore(current);
    return next;
  },
  updateAgent(id: string, patch: Partial<AgentRecord>) {
    const current = readStore();
    const index = current.agents.findIndex((agent) => agent.id === id);
    if (index === -1) {
      return undefined;
    }
    current.agents[index] = { ...current.agents[index], ...patch };
    writeStore(current);
    return current.agents[index];
  },
  createTask(agentId: string, description: string) {
    const task: TaskRecord = {
      id: crypto.randomUUID(),
      agentId,
      description,
      status: "QUEUED",
      iterations: 0
    };
    const current = readStore();
    current.tasks.push(task);
    writeStore(current);
    return task;
  },
  updateTask(id: string, patch: Partial<TaskRecord>) {
    const current = readStore();
    const index = current.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      return undefined;
    }
    current.tasks[index] = { ...current.tasks[index], ...patch };
    writeStore(current);
    return current.tasks[index];
  },
  listTasks(agentId: string) {
    return readStore().tasks.filter((task) => task.agentId === agentId);
  },
  listTransactions(agentId: string) {
    return readStore().transactions[agentId] || [];
  },
  addTransaction(tx: Omit<TransactionRecord, "id" | "createdAt">) {
    const current = readStore();
    const record: TransactionRecord = {
      ...tx,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    current.transactions[tx.agentId] = [...(current.transactions[tx.agentId] || []), record];
    const agentIndex = current.agents.findIndex((agent) => agent.id === tx.agentId);
    if (agentIndex !== -1) {
      current.agents[agentIndex].spent += tx.amount;
    }
    writeStore(current);
    return record;
  },
  listActivities(agentId: string) {
    return readStore().activities[agentId] || [];
  },
  addActivity(agentId: string, event: ActivityEvent) {
    const current = readStore();
    current.activities[agentId] = [...(current.activities[agentId] || []), event].slice(-200);
    writeStore(current);
  },
  getStats() {
    const current = readStore();
    const agents = current.agents;
    const totalSpent = Object.values(current.transactions)
      .flat()
      .reduce((sum, tx) => sum + tx.amount, 0);
    const apiCalls = (current.activities && Object.values(current.activities).flat().filter((entry) => entry.type === "PAYMENT").length) || 0;
    return {
      activeAgents: agents.filter((agent) => agent.status === "RUNNING" || agent.status === "IDLE").length,
      totalAgents: agents.length,
      totalSpent,
      apiCalls
    };
  }
};
