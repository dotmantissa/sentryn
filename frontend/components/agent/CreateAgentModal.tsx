"use client";

import { useState } from "react";
import { createAgent } from "../../lib/api";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

const steps = [
  "Agent created in database",
  "Provisioning Circle wallet...",
  "Registering on Arc...",
  "Funding wallet..."
];

export function CreateAgentModal({ triggerLabel = "Create Agent" }: { triggerLabel?: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(-1);
  const [agentId, setAgentId] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setStep(0);
    const payload = {
      name: String(formData.get("name") || ""),
      taskDescription: String(formData.get("taskDescription") || ""),
      budgetCeiling: Number(formData.get("budgetCeiling") || 0),
      autoFundAmount: Number(formData.get("autoFundAmount") || 0)
    };
    const timer = setInterval(() => setStep((current) => Math.min(current + 1, steps.length - 1)), 650);
    const result = await createAgent(payload);
    clearInterval(timer);
    setStep(steps.length - 1);
    setAgentId(result.agent?.id || "agent-marketwatch-1");
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Create Agent">
        {step === -1 ? (
          <form
            className="space-y-4"
            action={async (formData) => {
              await submit(formData);
            }}
          >
            <div className="space-y-2">
              <label className="text-[13px] text-[var(--text-muted)]">Agent Name</label>
              <input name="name" className="w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" required />
            </div>
            <div className="space-y-2">
              <label className="text-[13px] text-[var(--text-muted)]">Task Description</label>
              <textarea name="taskDescription" rows={4} className="w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[13px] text-[var(--text-muted)]">Budget Ceiling</label>
                <input name="budgetCeiling" type="number" min="1" max="1000" className="w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" required />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] text-[var(--text-muted)]">Auto-Fund Amount</label>
                <input name="autoFundAmount" type="number" min="0" className="w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" />
              </div>
            </div>
            <Button type="submit" className="w-full">Create Agent →</Button>
          </form>
        ) : (
          <div>
            <div className="space-y-3">
              {steps.map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-[10px] bg-[var(--bg)] px-3 py-3">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] ${index < step ? "bg-[var(--accent-mid)] text-white" : index === step ? "border-2 border-[var(--accent)] text-[var(--accent)]" : "bg-white text-[var(--text-faint)]"}`}>
                    {index < step ? "✓" : index === step ? "◌" : "•"}
                  </span>
                  <span className="text-[14px] text-[var(--text-muted)]">{item}</span>
                </div>
              ))}
            </div>
            {agentId ? <Button href={`/dashboard/agents/${agentId}`} className="mt-5 w-full">Agent ready → View Agent</Button> : null}
          </div>
        )}
      </Modal>
    </>
  );
}
