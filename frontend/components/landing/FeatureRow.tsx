import { S } from "../../lib/styles";
import { Card } from "../ui/Card";
import { Tag } from "../ui/Tag";
import { StatusPill } from "../ui/StatusPill";

export function WalletMockup() {
  return (
    <Card style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 600 }}>MarketWatch-1</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Arc Testnet</div>
        </div>
        <StatusPill status="RUNNING" />
      </div>
      <div style={{ background: "var(--bg)", borderRadius: 10, padding: 16, textAlign: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: "var(--text-faint)", textTransform: "uppercase" }}>USDC Balance</div>
        <div style={{ fontSize: 36, fontWeight: 700 }}>3.24 <span style={{ fontSize: 16, color: "var(--text-muted)" }}>USDC</span></div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Budget: 5.00 USDC · 1.76 spent</div>
      </div>
      <div style={{ fontFamily: "monospace", fontSize: 11, color: "var(--text-faint)", background: "var(--bg)", borderRadius: 6, padding: "7px 10px", marginBottom: 12 }}>0x4f3a…c2b9 · arc-testnet</div>
      {[
        ["↑", "#FEF3EB", "#C06020", "Nanopayment · Price Feed API", "Channel settled · 0x91fa…", "−0.010"],
        ["↑", "#FEF3EB", "#C06020", "Escrow · Report Generator", "Released on delivery", "−0.500"],
        ["↓", "#EAF6F0", "#1F6B46", "Funded by owner", "USDC deposit · 0xd2a1…", "+5.000"]
      ].map(([icon, bg, color, title, sub, amt], index) => (
        <div key={title} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: index < 2 ? "1px solid var(--border)" : "none" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{icon}</div>
            <div>
              <div style={{ fontSize: 13 }}>{title}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{sub}</div>
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{amt}</div>
        </div>
      ))}
    </Card>
  );
}

export function NanopayMockup() {
  return (
    <Card style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ fontWeight: 600 }}>Active Payment Channel</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11 }}>
          <span className="live-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-mid)" }} />
          <span>Live</span>
        </div>
      </div>
      <div style={{ background: "var(--bg)", borderRadius: 10, padding: 14, marginBottom: 14 }}>
        {[
          ["Service", "Competitor Price Feed"],
          ["Rate", "0.002 USDC / call"],
          ["Channel deposit", "0.050 USDC"],
          ["Cumulative owed", "0.031 USDC (15 calls)"]
        ].map(([k, v], index) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: index === 3 ? "var(--accent-mid)" : "var(--text-muted)", marginBottom: index < 3 ? 8 : 0 }}>
            <span>{k}</span><span>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, color: "var(--text-faint)", textTransform: "uppercase", marginBottom: 8 }}>Channel spend</div>
      <div style={{ height: 5, background: "var(--accent-light)", borderRadius: 4, overflow: "hidden", marginBottom: 14 }}><div style={{ width: "63%", height: "100%", background: "linear-gradient(90deg, var(--accent-mid), var(--accent))" }} /></div>
      {[["#15", "AAPL $189.42"], ["#14", "MSFT $412.01"], ["#13", "GOOGL $172.88"], ["#12", "META $555.30"]].map(([call, desc]) => (
        <div key={call} style={{ background: "var(--bg)", borderRadius: 7, padding: "7px 10px", display: "grid", gridTemplateColumns: "48px 1fr auto auto", gap: 8, marginBottom: 8, fontSize: 12.5 }}>
          <span style={{ color: "var(--text-faint)" }}>{call}</span>
          <span>{desc}</span>
          <span style={{ color: "var(--accent-mid)" }}>+0.002</span>
          <span style={{ fontFamily: "monospace", color: "var(--text-faint)" }}>0x…hash</span>
        </div>
      ))}
    </Card>
  );
}

export function LedgerMockup() {
  return (
    <Card style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontWeight: 600 }}>CreditLedger — MarketWatch-1</div>
        <div style={{ fontFamily: "monospace", fontSize: 11, color: "var(--text-faint)", background: "var(--bg)", borderRadius: 999, padding: "6px 10px" }}>Arc · 0x4f3a…c2b9</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        <div style={{ background: "var(--bg)", borderRadius: 9, padding: 12 }}><div style={{ fontSize: 12, color: "var(--text-faint)" }}>Total Spend</div><div style={{ fontSize: 28, fontWeight: 700 }}>$84.2</div></div>
        <div style={{ background: "var(--bg)", borderRadius: 9, padding: 12 }}><div style={{ fontSize: 12, color: "var(--text-faint)" }}>Transactions</div><div style={{ fontSize: 28, fontWeight: 700 }}>12,481</div></div>
      </div>
      {[
        ["nano", "#F5F0FF", "#7B5CF0", "Competitor Price Feed", "2 min ago", "0.031 USDC", "0x7f2a…"],
        ["escrow", "#FFF3E8", "#C06020", "AI Report Generator", "4 min ago", "0.500 USDC", "0x3c9b…"],
        ["nano", "#F5F0FF", "#7B5CF0", "Competitor Price Feed", "18 min ago", "0.024 USDC", "0xa1d4…"],
        ["bridge", "#E8F0FF", "#3B6AD4", "CCTP → Base", "1 hr ago", "2.000 USDC", "0x6e8c…"]
      ].map(([type, bg, color, name, time, amount, hash], index) => (
        <div key={`${type}-${name}`} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: index < 3 ? "1px solid var(--border)" : "none", fontSize: 12.5 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ background: bg, color, fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 4, textTransform: "uppercase", height: "fit-content" }}>{type}</span>
            <div><div>{name}</div><div style={{ color: "var(--text-muted)" }}>{time}</div></div>
          </div>
          <div style={{ textAlign: "right" }}><div>{amount}</div><div style={{ fontFamily: "monospace", color: "var(--text-faint)" }}>{hash}</div></div>
        </div>
      ))}
    </Card>
  );
}

export function FeatureRow({
  reverse,
  tag,
  headline,
  accentLine,
  body,
  bullets,
  mockup
}: {
  reverse?: boolean;
  tag: string;
  headline: string;
  accentLine: string;
  body: string;
  bullets: string[];
  mockup: React.ReactNode;
}) {
  return (
    <section style={{ background: "var(--bg-card)", padding: "100px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        {!reverse ? (
          <>
            <div>
              <Tag>{tag}</Tag>
              <h2 style={{ ...S.h3, marginTop: 18 }}>{headline}<br /><em style={S.serif}>{accentLine}</em></h2>
              <p style={{ ...S.muted, marginTop: 18, maxWidth: 480 }}>{body}</p>
              <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
                {bullets.map((bullet) => <div key={bullet} style={{ display: "flex", gap: 10, color: "var(--text-muted)", fontSize: 14 }}><span style={{ color: "var(--accent-mid)" }}>●</span><span>{bullet}</span></div>)}
              </div>
            </div>
            <div>{mockup}</div>
          </>
        ) : (
          <>
            <div>{mockup}</div>
            <div>
              <Tag>{tag}</Tag>
              <h2 style={{ ...S.h3, marginTop: 18 }}>{headline}<br /><em style={S.serif}>{accentLine}</em></h2>
              <p style={{ ...S.muted, marginTop: 18, maxWidth: 480 }}>{body}</p>
              <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
                {bullets.map((bullet) => <div key={bullet} style={{ display: "flex", gap: 10, color: "var(--text-muted)", fontSize: 14 }}><span style={{ color: "var(--accent-mid)" }}>●</span><span>{bullet}</span></div>)}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
