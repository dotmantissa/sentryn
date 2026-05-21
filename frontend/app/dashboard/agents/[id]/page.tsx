import { ActivityFeed } from "../../../../components/agent/ActivityFeed";
import { SpendChart } from "../../../../components/agent/SpendChart";
import { WalletBalance } from "../../../../components/agent/WalletBalance";
import { Button } from "../../../../components/ui/Button";
import { Card } from "../../../../components/ui/Card";
import { StatusPill } from "../../../../components/ui/StatusPill";
import { fetchActivity, fetchAgent, runAgent } from "../../../../lib/api";
import { formatUSDC, truncateAddress } from "../../../../lib/utils";

const explorerUrl = process.env.NEXT_PUBLIC_ARC_EXPLORER_URL || "https://testnet.arcscan.app";

export default async function AgentDetailPage({ params }: { params: { id: string } }) {
  const [agent, events] = await Promise.all([fetchAgent(params.id), fetchActivity(params.id)]);
  if (!agent) {
    return <div className="card p-8">Agent not found.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.08fr,0.92fr]">
      <div className="space-y-6">
        <Card className="p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[34px] font-semibold tracking-[-0.03em]">{agent.name}</h1>
                <StatusPill status={agent.status} />
              </div>
              <p className="mt-4 max-w-[62ch] text-[15px] text-[var(--text-muted)]">{agent.taskDescription}</p>
              <a className="mono mt-4 inline-block text-[13px] text-[var(--text-muted)] underline" href={`${explorerUrl}/address/${agent.walletAddress}`} target="_blank">
                {truncateAddress(agent.walletAddress, 10, 8)} ↗
              </a>
            </div>
            <form action={async () => { "use server"; await runAgent(agent.id); }}>
              <Button type="submit">Run Task</Button>
            </form>
          </div>
        </Card>

        <WalletBalance agentId={agent.id} walletAddress={agent.walletAddress} />
        <SpendChart events={events} />

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[20px] font-semibold tracking-[-0.03em]">Services Used</h2>
            <span className="text-[12px] text-[var(--text-faint)]">{agent.transactions?.length || 0} entries</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead className="text-[var(--text-faint)]">
                <tr>
                  <th className="pb-3 font-medium">Service name</th>
                  <th className="pb-3 font-medium">Pricing model</th>
                  <th className="pb-3 font-medium">Calls / Units</th>
                  <th className="pb-3 font-medium">Total Paid</th>
                  <th className="pb-3 font-medium">Last Used</th>
                </tr>
              </thead>
              <tbody>
                {(agent.transactions || []).map((tx) => (
                  <tr key={tx.id} className="border-t border-[var(--border)]">
                    <td className="py-3">{tx.serviceId}</td>
                    <td className="py-3">{tx.txType}</td>
                    <td className="py-3">1</td>
                    <td className="py-3">{formatUSDC(tx.amount, 3)}</td>
                    <td className="py-3">{new Date(tx.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <ActivityFeed agentId={agent.id} />
    </div>
  );
}
