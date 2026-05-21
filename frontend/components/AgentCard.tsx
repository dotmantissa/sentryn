type AgentCardProps = {
  agent: {
    id: string;
    name: string;
    status: string;
    budgetCeiling: number;
    spent: number;
  };
};

export function AgentCard({ agent }: AgentCardProps) {
  const progress = Math.min((agent.spent / agent.budgetCeiling) * 100, 100);
  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{agent.name}</h3>
          <p className="text-sm text-slate-500">{agent.status}</p>
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">{agent.id.slice(0, 8)}</span>
      </div>
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-sm">
          <span>Budget</span>
          <span>{agent.spent.toFixed(2)} / {agent.budgetCeiling.toFixed(2)} USDC</span>
        </div>
        <div className="h-2 rounded-full bg-slate-200">
          <div className="h-2 rounded-full bg-ocean" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

