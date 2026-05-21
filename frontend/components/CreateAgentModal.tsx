"use client";

import { useState } from "react";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";

export function CreateAgentModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);

    const response = await fetch(`${backendUrl}/api/agents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        taskDescription: form.get("taskDescription"),
        budgetCeiling: Number(form.get("budgetCeiling")),
        autoFundAmount: Number(form.get("autoFundAmount"))
      })
    });

    const data = await response.json();
    setLoading(false);
    if (data.agent?.id) {
      window.location.href = `/dashboard/agents/${data.agent.id}`;
    }
  }

  return (
    <>
      <button className="rounded-full bg-ink px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>
        Create Agent
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6">
          <form onSubmit={submit} className="w-full max-w-xl rounded-[28px] bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Create Agent</h2>
              <button type="button" onClick={() => setOpen(false)}>Close</button>
            </div>
            <div className="grid gap-4">
              <input name="name" placeholder="Agent name" className="rounded-2xl border px-4 py-3" required />
              <textarea
                name="taskDescription"
                placeholder="Monitor competitor pricing and generate a weekly report..."
                className="min-h-32 rounded-2xl border px-4 py-3"
                required
              />
              <input name="budgetCeiling" type="number" min="1" max="1000" className="rounded-2xl border px-4 py-3" required />
              <input name="autoFundAmount" type="number" min="0" step="0.01" className="rounded-2xl border px-4 py-3" defaultValue="10" />
            </div>
            <button disabled={loading} className="mt-6 rounded-full bg-ocean px-5 py-3 text-white">
              {loading ? "Creating..." : "Launch agent"}
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
