import { Button } from "../ui/Button";

export function LandingNav() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 20, background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", height: 62, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 600, fontSize: 18 }}>sentryn<span style={{ color: "var(--accent)" }}>.</span></div>
        <nav style={{ display: "flex", gap: 24, fontSize: 14, color: "var(--text-muted)" }}>
          <a href="#features">Features</a>
          <a href="/dashboard/marketplace">Marketplace</a>
          <a href="#">Docs</a>
        </nav>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button href="#" variant="ghost" size="sm">Sign In</Button>
          <Button href="/dashboard">Launch App →</Button>
        </div>
      </div>
    </header>
  );
}
