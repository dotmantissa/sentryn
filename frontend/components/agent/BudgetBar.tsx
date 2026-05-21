import { tokens } from "../../lib/tokens";

export function BudgetBar({ spent, budget }: { spent: number; budget: number }) {
  const percent = Math.min(100, budget ? (spent / budget) * 100 : 0);
  const color = percent >= 85 ? tokens.budget.danger : percent >= 60 ? tokens.budget.warn : tokens.budget.safe;

  return (
    <div className="relative h-3 overflow-hidden rounded-full bg-[var(--accent-light)]">
      <div className="h-full rounded-full transition-all duration-300 ease-out" style={{ width: `${percent}%`, background: color }} />
      <span className="absolute right-2 top-[-18px] text-[11px] font-medium text-[var(--text-muted)]">{Math.round(percent)}%</span>
    </div>
  );
}
