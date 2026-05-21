import crypto from "node:crypto";

export function toAgentIdBytes32(agentId: string) {
  return `0x${crypto.createHash("sha256").update(agentId).digest("hex")}`;
}

