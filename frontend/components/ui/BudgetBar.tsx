import { S } from "../../lib/styles";

export function BudgetBar({ spent, ceiling }: { spent: number; ceiling: number }) {
  const pct = ceiling > 0 ? Math.min(100, (spent / ceiling) * 100) : 0;
  const fill = pct < 60 ? "var(--accent-mid)" : pct < 85 ? "#E6A817" : "#D94F4F";
  return (
    <div>
      <div style={{ height: 5, background: "var(--accent-light)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: fill, transition: "width .4s ease" }} />
      </div>
      <div style={{ marginTop: 6, fontSize: 12, color: "var(--text-muted)" }}>{spent.toFixed(2)} / {ceiling.toFixed(2)} USDC · {Math.round(pct)}%</div>
    </div>
  );
}
