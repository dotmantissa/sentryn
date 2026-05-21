"use client";

import { useState } from "react";
import { S } from "../../lib/styles";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

const steps = ["Agent created in database", "Provisioning Circle wallet…", "Registering on Arc…", "Funding wallet…"];

export function CreateAgentModal() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<"form" | "progress">("form");
  const [progress, setProgress] = useState(0);

  const start = () => {
    setStage("progress");
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setProgress(i);
      if (i >= steps.length) clearInterval(timer);
    }, 700);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Create Agent</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        {stage === "form" ? (
          <div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Create Agent</div>
            <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 8 }}>Deploy an autonomous agent with its own onchain wallet</div>
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              <input placeholder="Agent Name" style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, fontSize: 14, fontFamily: "var(--font-body)", background: "var(--bg)", outline: "none" }} />
              <textarea rows={4} placeholder="Monitor competitor pricing for 5 products and write a daily summary report. Stay under budget." style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, fontSize: 14, fontFamily: "var(--font-body)", background: "var(--bg)", outline: "none" }} />
              <input placeholder="Budget Ceiling (USDC)" type="number" style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, fontSize: 14, fontFamily: "var(--font-body)", background: "var(--bg)", outline: "none" }} />
              <input placeholder="Auto-Fund Amount (USDC)" type="number" style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, fontSize: 14, fontFamily: "var(--font-body)", background: "var(--bg)", outline: "none" }} />
            </div>
            <div style={{ marginTop: 16 }}><Button onClick={start} fullWidth>Create Agent →</Button></div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Provisioning agent…</div>
            <div style={{ marginTop: 18 }}>
              {steps.map((step, index) => {
                const done = index < progress;
                const current = index === progress;
                return (
                  <div key={step} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, padding: "10px 0", borderBottom: index < steps.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: done ? "var(--accent-mid)" : "transparent", border: done ? "none" : "2px solid var(--accent-mid)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{done ? "✓" : current ? "◌" : "•"}</div>
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
            {progress >= steps.length ? <div style={{ marginTop: 16 }}><Button href="/dashboard/agents/agent-marketwatch-1" fullWidth>Agent ready →</Button></div> : null}
          </div>
        )}
      </Modal>
    </>
  );
}
