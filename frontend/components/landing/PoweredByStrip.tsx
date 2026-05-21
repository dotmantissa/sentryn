const logos = [
  ["Circle", "#1D2DE4", "C"],
  ["Arc L1", "#0A0A0A", "A"],
  ["Anthropic", "#C96442", "✦"],
  ["USDC", "#2775CA", "$"],
  ["CCTP", "#627EEA", "⬡"]
];

export function PoweredByStrip() {
  return (
    <section style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "22px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        <div style={{ fontSize: 11.5, textTransform: "uppercase", color: "var(--text-faint)", letterSpacing: ".06em" }}>Built with</div>
        {logos.map(([label, bg, symbol]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: "var(--text-muted)", opacity: 0.65 }}>
            <div style={{ width: 22, height: 22, borderRadius: 5, background: bg, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{symbol}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
