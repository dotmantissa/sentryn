import { ActivityFeed } from "../../../../components/ActivityFeed";
import { RunTaskButton } from "../../../../components/RunTaskButton";
import { WalletBalance } from "../../../../components/WalletBalance";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";
const explorerUrl = process.env.NEXT_PUBLIC_ARC_EXPLORER_URL || "https://testnet.arcscan.app";

async function getAgent(id: string) {
  const response = await fetch(`${backendUrl}/api/agents/${id}`, { cache: "no-store" });
  if (!response.ok) {
    return null;
  }
  return response.json();
}

export default async function AgentDetailPage({ params }: { params: { id: string } }) {
  const agent = await getAgent(params.id);
  if (!agent) {
    return <main className="p-10">Agent not found.</main>;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <section className="rounded-[32px] bg-white/70 p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ocean">{agent.status}</p>
              <h1 className="mt-2 text-4xl font-bold">{agent.name}</h1>
              <a className="mt-3 inline-block text-sm text-slate-500 underline" href={`${explorerUrl}/address/${agent.walletAddress}`} target="_blank">
                {agent.walletAddress}
              </a>
            </div>
            <RunTaskButton agentId={params.id} />
          </div>
          <div className="mt-6 h-3 rounded-full bg-slate-200">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-ocean to-signal"
              style={{ width: `${Math.min((agent.spent / agent.budgetCeiling) * 100, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-slate-500">
            {agent.spent.toFixed(2)} / {agent.budgetCeiling.toFixed(2)} USDC spent
          </p>
          <div className="mt-8">
            <ActivityFeed agentId={agent.id} />
          </div>
        </section>
        <section className="space-y-6">
          <WalletBalance agentId={agent.id} />
          <div className="rounded-3xl bg-white/70 p-5 shadow-sm">
            <h2 className="text-xl font-semibold">Purchases</h2>
            <div className="mt-4 space-y-3">
              {agent.transactions.map((tx: { id: string; txType: string; amount: number; txHash: string }) => (
                <div key={tx.id} className="rounded-2xl border border-slate-200 p-4">
                  <p className="font-medium">{tx.txType}</p>
                  <p className="text-sm text-slate-500">{tx.amount.toFixed(6)} USDC</p>
                  <a className="text-sm underline" href={`${explorerUrl}/tx/${tx.txHash}`} target="_blank">{tx.txHash.slice(0, 14)}...</a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
