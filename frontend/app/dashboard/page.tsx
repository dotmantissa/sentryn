import Link from "next/link";
import { AgentCard } from "../../components/AgentCard";
import { CreateAgentModal } from "../../components/CreateAgentModal";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";

async function getAgents() {
  const response = await fetch(`${backendUrl}/api/agents`, { cache: "no-store" });
  if (!response.ok) {
    return [];
  }
  return response.json();
}

async function getStats() {
  const response = await fetch(`${backendUrl}/api/stats`, { cache: "no-store" });
  if (!response.ok) {
    return {
      activeAgents: 0,
      totalSpent: 0,
      apiCalls: 0
    };
  }
  return response.json();
}

export default async function DashboardPage() {
  const agents = await getAgents();
  const stats = await getStats();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-ocean">Sentryn Command</p>
          <h1 className="text-4xl font-bold">Dashboard</h1>
        </div>
        <CreateAgentModal />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white/70 p-5 shadow-sm"><p className="text-sm text-slate-500">Active agents</p><p className="mt-2 text-3xl font-semibold">{stats.activeAgents}</p></div>
        <div className="rounded-3xl bg-white/70 p-5 shadow-sm"><p className="text-sm text-slate-500">USDC spent today</p><p className="mt-2 text-3xl font-semibold">{Number(stats.totalSpent || 0).toFixed(2)}</p></div>
        <div className="rounded-3xl bg-white/70 p-5 shadow-sm"><p className="text-sm text-slate-500">API calls executed</p><p className="mt-2 text-3xl font-semibold">{stats.apiCalls}</p></div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent: { id: string; name: string; status: string; budgetCeiling: number; spent: number }) => (
          <Link key={agent.id} href={`/dashboard/agents/${agent.id}`}>
            <AgentCard agent={agent} />
          </Link>
        ))}
      </div>
    </main>
  );
}
