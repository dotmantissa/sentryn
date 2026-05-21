import { buildFallbackPlan, type AgentAction } from "./planner.js";
import { ActivityEmitter } from "../events/activityEmitter.js";
import { store } from "../state/store.js";
import { checkBalance } from "./tools/checkBalance.js";
import { discoverServices } from "./tools/discoverServices.js";
import { nanopay } from "./tools/nanopay.js";
import { escrowPurchase } from "./tools/escrowPurchase.js";
import { bridgeUSDC } from "../circle/cctp.js";

export interface AgentTask {
  agentId: string;
  walletId: string;
  walletAddress: string;
  budgetCeiling: number;
  taskDescription: string;
  maxIterations: number;
}

export async function runAgent(task: AgentTask, emitter: ActivityEmitter): Promise<void> {
  const plan = buildFallbackPlan(task.taskDescription);
  let spent = store.getAgent(task.agentId)?.spent || 0;
  let discoveredServices: Array<{
    serviceId: string;
    pricingModel: string;
    name: string;
  }> = [];

  for (let index = 0; index < Math.min(plan.length, task.maxIterations); index++) {
    const action = plan[index] as AgentAction;
    const timestamp = Date.now();

    emitter.emit(task.agentId, {
      type: "REASONING",
      agentId: task.agentId,
      content: action.reasoning,
      timestamp
    });

    emitter.emit(task.agentId, {
      type: "TOOL_CALL",
      agentId: task.agentId,
      tool: action.type,
      parameters: action.parameters,
      timestamp
    });

    let result: unknown;

    if (action.type === "checkBalance") {
      result = await checkBalance(task.walletId, spent, task.budgetCeiling);
      emitter.emit(task.agentId, {
        type: "BALANCE",
        agentId: task.agentId,
        ...(result as { balance: string; spent: string; remaining: string }),
        timestamp: Date.now()
      });
    }

    if (action.type === "discoverServices") {
      result = await discoverServices(action.parameters.query);
      discoveredServices = result as Array<{
        serviceId: string;
        pricingModel: string;
        name: string;
      }>;
    }

    if (action.type === "nanopay") {
      const serviceId =
        action.parameters.serviceId ||
        discoveredServices.find((service) => service.pricingModel === "PerCall")?.serviceId;
      if (!serviceId) {
        throw new Error("No per-call marketplace service available for nanopay.");
      }
      result = await nanopay(task.agentId, task.walletId, task.walletAddress, serviceId, action.parameters.numCalls);
      spent += Number((result as { totalPaid: string }).totalPaid);
      emitter.emit(task.agentId, {
        type: "PAYMENT",
        agentId: task.agentId,
        serviceId,
        amount: (result as { totalPaid: string }).totalPaid,
        txHash: (result as { txHash: string }).txHash,
        timestamp: Date.now()
      });
    }

    if (action.type === "escrowPurchase") {
      const serviceId =
        action.parameters.serviceId ||
        discoveredServices.find((service) => service.pricingModel === "FlatFee")?.serviceId;
      if (!serviceId) {
        throw new Error("No flat-fee marketplace service available for escrow.");
      }
      result = await escrowPurchase(task.agentId, task.walletId, serviceId, action.parameters.deliverable);
      spent += Number((result as { amountPaid: string }).amountPaid);
      emitter.emit(task.agentId, {
        type: "PAYMENT",
        agentId: task.agentId,
        serviceId,
        amount: (result as { amountPaid: string }).amountPaid,
        txHash: (result as { txHash: string }).txHash,
        timestamp: Date.now()
      });
    }

    if (action.type === "bridgeUSDC") {
      result = await bridgeUSDC(action.parameters.targetChain, action.parameters.amount);
    }

    if (action.type === "complete") {
      store.updateAgent(task.agentId, { status: "COMPLETED" });
      emitter.emit(task.agentId, {
        type: "COMPLETE",
        agentId: task.agentId,
        summary: action.parameters.summary,
        totalSpent: spent.toFixed(6),
        timestamp: Date.now()
      });
      return;
    }

    emitter.emit(task.agentId, {
      type: "TOOL_RESULT",
      agentId: task.agentId,
      tool: action.type,
      result,
      timestamp: Date.now()
    });

    if (spent >= task.budgetCeiling) {
      store.updateAgent(task.agentId, { status: "BUDGET_EXHAUSTED" });
      emitter.emit(task.agentId, {
        type: "ERROR",
        agentId: task.agentId,
        message: "Budget exhausted. Agent halted.",
        timestamp: Date.now()
      });
      return;
    }
  }
}
