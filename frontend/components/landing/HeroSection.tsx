import { S } from "../../lib/styles";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { StatusPill } from "../ui/StatusPill";

const trustBadges = ["Arc Testnet", "Circle Developer", "USDC on-chain"];

function PreviewFeedItem({ type, text }: { type: "reasoning" | "tool" | "payment"; text: React.ReactNode }) {
  const dot = type === "reasoning" ? "#5B9FD4" : type === "tool" ? "#9B72CF" : "#4CAF82";
  return (
    <div className="animate-slideIn" style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 10px", borderRadius: 8, marginBottom: 5, fontSize: 12.5, ...(S.feed[type] as React.CSSProperties) }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: dot, flexShrink: 0, marginTop: 3 }} />
      <div style={{ color: "var(--text)" }}>{text}</div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 32px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
      <div className="animate-fadeInUp">
        <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent-mid)" }} />
          Built on Arc · Powered by Circle
        </div>
        <h1 style={{ ...S.h1, marginBottom: 24 }}>
          Autonomous payments,
          <br />
          <em style={S.serif}>for AI agents.</em>
        </h1>
        <p style={{ ...S.muted, maxWidth: 440, marginBottom: 32 }}>
          Sentryn gives every AI agent its own onchain identity, a Circle wallet, and the infrastructure to discover, negotiate, and execute USDC-settled transactions — entirely without human approval.
        </p>
        <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
          <Button href="/dashboard">Launch App →</Button>
          <Button href="#" variant="ghost">Read the Docs</Button>
        </div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {trustBadges.map((item, index) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--text-muted)" }}>{item}</div>
              {index < trustBadges.length - 1 ? <span style={{ width: 1, height: 14, background: "var(--border-card)" }} /> : null}
            </div>
          ))}
        </div>
      </div>
      <Card style={{ boxShadow: "var(--shadow-md)", padding: 20, borderRadius: 16, position: "relative", overflow: "visible" }}>
        <div style={{ position: "absolute", right: 20, top: 16, background: "#EAF6F0", color: "#1F6B46", fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 5 }}>↑ 34% under budget</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6057" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBC2E" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA41" }} />
            </div>
            <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>MarketWatch-1 · Agent Dashboard</span>
          </div>
          <StatusPill status="RUNNING" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
          {[
            ["Balance", "3.24", "USDC remaining"],
            ["API Calls", "47", "this session"],
            ["Spent", "1.76", "of 5.00 USDC"]
          ].map(([label, value, sub]) => (
            <div key={label} style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 11, color: "var(--text-faint)", textTransform: "uppercase", letterSpacing: ".05em" }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-.02em", marginTop: 4 }}>{value}</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--accent-mid)" }}>{sub}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>Live Activity</div>
        <PreviewFeedItem type="reasoning" text="Evaluating pricing data service — $0.002/call fits within budget" />
        <PreviewFeedItem type="tool" text={<><code style={{ fontFamily: "monospace", background: "rgba(0,0,0,.05)", padding: "1px 4px", borderRadius: 3 }}>nanopay</code> → Competitor Price Feed · 5 calls</>} />
        <PreviewFeedItem type="payment" text={<><strong style={{ color: "#1F6B46" }}>Paid 0.010 USDC</strong> · Channel settled · 0x4f3a…</>} />
        <PreviewFeedItem type="reasoning" text="Sufficient data collected. Opening escrow for report generation" />
        <PreviewFeedItem type="payment" text={<><strong style={{ color: "#1F6B46" }}>Escrow locked 0.50 USDC</strong> · Deal ID: 0x9c2b…</>} />
        <div style={{ position: "absolute", bottom: -18, left: -22, background: "var(--bg-card)", border: "1px solid var(--border-card)", borderRadius: 10, boxShadow: "var(--shadow-md)", padding: "10px 14px", minWidth: 160 }}>
          <div style={{ fontSize: 11, color: "var(--text-faint)" }}>Onchain Txns</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>12,481</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>across all agents today</div>
        </div>
      </Card>
    </section>
  );
}
