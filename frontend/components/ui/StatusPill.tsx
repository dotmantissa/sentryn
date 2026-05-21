import { S } from "../../lib/styles";
import type { AgentStatus } from "../../lib/types";

const prefixes: Record<string, string> = {
  RUNNING: "●",
  IDLE: "○",
  PAUSED: "⏸",
  ERROR: "✗",
  COMPLETED: "✓",
  BUDGET_EXHAUSTED: "✗"
};

export function StatusPill({ status }: { status: AgentStatus | string }) {
  const style = S.status[status] || S.status.IDLE;
  return (
    <span style={{ ...style, fontSize: "11px", fontWeight: 500, padding: "3px 10px", borderRadius: "20px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
      <span>{prefixes[status] || "○"}</span>
      <span>{status.replace(/_/g, " ")}</span>
    </span>
  );
}
