import type { Server as SocketIOServer } from "socket.io";
import { store } from "../state/store.js";

export type ActivityEvent =
  | { type: "REASONING"; agentId: string; content: string; timestamp: number }
  | { type: "TOOL_CALL"; agentId: string; tool: string; parameters: unknown; timestamp: number }
  | { type: "TOOL_RESULT"; agentId: string; tool: string; result: unknown; timestamp: number }
  | { type: "PAYMENT"; agentId: string; serviceId: string; amount: string; txHash: string; timestamp: number }
  | { type: "BALANCE"; agentId: string; balance: string; spent: string; remaining: string; timestamp: number }
  | { type: "COMPLETE"; agentId: string; summary: string; totalSpent: string; timestamp: number }
  | { type: "ERROR"; agentId: string; message: string; timestamp: number };

export class ActivityEmitter {
  constructor(private readonly io: SocketIOServer) {}

  emit(agentId: string, event: ActivityEvent) {
    store.addActivity(agentId, event);
    this.io.to(`agent:${agentId}`).emit("activity", event);
  }
}
