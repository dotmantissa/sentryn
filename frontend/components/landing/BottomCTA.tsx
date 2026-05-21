import { Button } from "../ui/Button";

export function BottomCTA() {
  return (
    <>
      <section style={{ background: "var(--bg-dark)", padding: "100px 32px", textAlign: "center" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 46, fontWeight: 700, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Deploy your first agent,
            <br />
            <em style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "#7EC8A4", fontWeight: 500 }}>in minutes.</em>
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,.55)", maxWidth: 480, margin: "20px auto 0", fontWeight: 300, lineHeight: 1.65 }}>
            Sentryn handles the wallets, contracts, and payment rails. You define the task, set the budget, and watch it go.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36 }}>
            <Button href="/dashboard" style={{ background: "#fff", color: "var(--bg-dark)" }}>Start Building — Free</Button>
            <Button href="#" variant="ghost" style={{ color: "#fff", border: "1.5px solid rgba(255,255,255,.2)" }}>View on GitHub →</Button>
          </div>
        </div>
      </section>
      <footer style={{ background: "var(--bg-dark)", borderTop: "1px solid rgba(255,255,255,.07)", padding: "40px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ color: "rgba(255,255,255,.8)", fontWeight: 600 }}>sentryn<span style={{ color: "#7EC8A4" }}>.</span></div>
          <div style={{ display: "flex", gap: 16, fontSize: 13, color: "rgba(255,255,255,.4)", flexWrap: "wrap" }}>
            <a href="#">Docs</a><a href="#">GitHub</a><a href="#">Arc Explorer</a><a href="#">Circle Console</a>
          </div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,.28)" }}>© 2025 Sentryn. Built on Arc by Circle.</div>
        </div>
      </footer>
    </>
  );
}
