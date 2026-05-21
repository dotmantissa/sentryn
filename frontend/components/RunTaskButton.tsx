"use client";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";

export function RunTaskButton({ agentId }: { agentId: string }) {
  async function runTask() {
    await fetch(`${backendUrl}/api/tasks/${agentId}/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
  }

  return (
    <button className="rounded-full bg-ink px-5 py-3 text-white" onClick={runTask}>
      Run Task
    </button>
  );
}
