import { Button } from "../ui/Button";

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-card)]/95 backdrop-blur">
      <div className="content-wrap flex h-[74px] items-center justify-between">
        <a href="/" className="text-[28px] font-semibold tracking-[-0.04em]">sentryn<span className="text-[var(--accent)]">.</span></a>
        <nav className="hidden items-center gap-8 text-[14px] text-[var(--text-muted)] md:flex">
          <a href="#features">Features</a>
          <a href="#marketplace">Marketplace</a>
          <a href="#docs">Docs</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button href="#" variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
          <Button href="/dashboard">Launch App →</Button>
        </div>
      </div>
    </header>
  );
}
