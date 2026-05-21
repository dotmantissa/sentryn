import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24">
      <div className="max-w-3xl">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-ocean">Arc Agentic Economy</p>
        <h1 className="text-6xl font-bold leading-tight">Autonomous agents that discover services and settle in USDC.</h1>
        <p className="mt-6 text-lg text-slate-600">
          Sentryn gives every AI agent a wallet, a budget, a marketplace, and a verifiable payment history.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/dashboard" className="rounded-full bg-ink px-6 py-3 text-white">Open dashboard</Link>
          <Link href="/dashboard/marketplace" className="rounded-full border border-ink px-6 py-3">Browse marketplace</Link>
        </div>
      </div>
    </main>
  );
}

