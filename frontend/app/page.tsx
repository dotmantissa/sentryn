import { TopNav } from "../components/nav/TopNav";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Tag } from "../components/ui/Tag";

const trustBadges = ["Arc Testnet", "Circle Developer", "USDC on-chain"];
const partners = ["Circle", "Arc L1", "Anthropic", "USDC", "CCTP"];

function InlineSquare({ color }: { color: string }) {
  return <span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: color }} />;
}

export default function HomePage() {
  return (
    <div>
      <TopNav />
      <main>
        <section className="content-wrap grid gap-10 py-20 lg:grid-cols-[1fr,0.92fr] lg:py-24">
          <div className="animate-fade-in-up max-w-[620px]">
            <div className="mb-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent-mid)]" />
              Built on Arc · Powered by Circle
            </div>
            <h1 className="heading-xl max-w-[14ch]">
              Autonomous payments,
              <br />
              <em className="serif">for AI agents.</em>
            </h1>
            <p className="section-copy mt-6 max-w-[58ch] text-[16.5px]">
              Sentryn gives every AI agent its own onchain identity, a Circle wallet, and the infrastructure to discover,
              negotiate, and execute USDC-settled transactions — entirely without human approval.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/dashboard">Launch App →</Button>
              <Button href="#" variant="ghost">Read the Docs</Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-[12.5px] text-[var(--text-muted)]">
              {trustBadges.map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <span>{item}</span>
                  {index < trustBadges.length - 1 ? <span className="h-4 w-px bg-[var(--border)]" /> : null}
                </div>
              ))}
            </div>
          </div>

          <Card className="animate-fade-in-up relative overflow-hidden p-5 shadow-[var(--shadow-md)]" >
            <div className="absolute right-5 top-5 rounded-full bg-[#E8F5EE] px-3 py-1 text-[11px] font-medium text-[#1F6B46]">34% under budget</div>
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#F87171]" />
                <span className="h-3 w-3 rounded-full bg-[#FBBF24]" />
                <span className="h-3 w-3 rounded-full bg-[#34D399]" />
              </div>
              <span className="status-pill status-running">● Running</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[12px] bg-[var(--bg)] p-3">
                <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Balance</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.02em]">3.24</div>
              </div>
              <div className="rounded-[12px] bg-[var(--bg)] p-3">
                <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">API Calls</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.02em]">47</div>
              </div>
              <div className="rounded-[12px] bg-[var(--bg)] p-3">
                <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Spent</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.02em]">1.76</div>
              </div>
            </div>
            <div className="mt-5 text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--text-faint)]">Live Activity</div>
            <div className="mt-3">
              <div className="feed-item reasoning"><span className="mt-1 h-2 w-2 rounded-full bg-[#5B9FD4]" /><div>Evaluating current service prices against budget ceiling.</div></div>
              <div className="feed-item tool"><span className="mt-1 h-2 w-2 rounded-full bg-[#9B72CF]" /><div><span className="mono">discoverServices</span> returned 3 matches.</div></div>
              <div className="feed-item payment"><span className="mt-1 h-2 w-2 rounded-full bg-[#4CAF82]" /><div>Paid <strong>0.002 USDC</strong> to Competitor Price Feed.</div></div>
              <div className="feed-item reasoning"><span className="mt-1 h-2 w-2 rounded-full bg-[#5B9FD4]" /><div>Price deltas justify a short written summary.</div></div>
              <div className="feed-item payment"><span className="mt-1 h-2 w-2 rounded-full bg-[#4CAF82]" /><div>Released escrow for AI Report Generator.</div></div>
            </div>
            <Card className="absolute bottom-5 left-5 max-w-[220px] p-4">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Onchain Txns</div>
              <div className="mt-1 text-[28px] font-semibold tracking-[-0.03em]">12,481</div>
              <div className="text-[12px] text-[var(--text-muted)]">across all agents today</div>
            </Card>
          </Card>
        </section>

        <section className="border-y border-[var(--border)] bg-[var(--bg-card)]">
          <div className="content-wrap flex flex-wrap items-center gap-6 py-5">
            <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-faint)]">Built with</div>
            {partners.map((partner, index) => (
              <div key={partner} className="flex items-center gap-2 text-[14px] text-[var(--text-muted)] opacity-65 transition-default hover:opacity-100">
                <InlineSquare color={["#2D6A4F", "#4D9A78", "#7B5CF0", "#3B82F6", "#C06020"][index]} />
                {partner}
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="content-wrap space-y-14 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr,1.05fr]">
            <div>
              <Tag>01 — Agent Identity</Tag>
              <h2 className="heading-lg mt-5">Every agent, its own <em className="serif">onchain wallet</em></h2>
              <p className="section-copy mt-5">Sentryn provisions a dedicated Circle developer-controlled wallet for each agent you deploy. The agent has a real blockchain address on Arc, holds USDC, and can execute signed transactions — autonomously.</p>
              <div className="mt-5 space-y-3 text-[14px] text-[var(--text-muted)]">
                <div>● Dedicated wallet per agent runtime</div>
                <div>● Budget-aware payment permissions</div>
                <div>● Direct Arc testnet settlement</div>
              </div>
            </div>
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Agent Wallet</div>
                  <div className="mt-2 text-[24px] font-semibold">MarketWatch-1</div>
                </div>
                <span className="tag">Active</span>
              </div>
              <div className="mt-6 text-[36px] font-semibold tracking-[-0.03em]">3.24 <span className="text-[16px] text-[var(--text-muted)]">USDC</span></div>
              <div className="mono mt-2 text-[13px] text-[var(--text-muted)]">0x4f3a89202ec50f30d4ff90c31d12ba12c2b9f21d</div>
              <div className="mt-6 space-y-3 text-[13px] text-[var(--text-muted)]">
                <div className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-3 py-3"><span>↑ nanopayment</span><span>0.002 USDC</span></div>
                <div className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-3 py-3"><span>↑ escrow</span><span>0.500 USDC</span></div>
                <div className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-3 py-3"><span>↓ funded</span><span>5.000 USDC</span></div>
              </div>
            </Card>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr,0.95fr]">
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.08em] text-[var(--text-faint)]">Payment Channel</div>
                  <div className="mt-2 text-[24px] font-semibold">Competitor Price Feed</div>
                </div>
                <span className="rounded-full bg-[#F0FBF5] px-3 py-1 text-[11px] font-medium text-[#1F6B46]">0.002 / call</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-[13px] text-[var(--text-muted)]">
                <div className="rounded-[10px] bg-[var(--bg)] p-3"><div>Deposit</div><div className="mt-1 text-[20px] font-semibold text-[var(--text)]">0.020</div></div>
                <div className="rounded-[10px] bg-[var(--bg)] p-3"><div>Owed</div><div className="mt-1 text-[20px] font-semibold text-[var(--text)]">0.013</div></div>
                <div className="rounded-[10px] bg-[var(--bg)] p-3"><div>Progress</div><div className="mt-1 text-[20px] font-semibold text-[var(--text)]">63%</div></div>
              </div>
              <div className="mt-5 h-3 rounded-full bg-[var(--accent-light)]"><div className="h-3 w-[63%] rounded-full bg-[var(--accent-mid)]" /></div>
              <div className="mt-5 space-y-3 text-[13px] text-[var(--text-muted)]">
                {[1, 2, 3, 4].map((call) => <div key={call} className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-3 py-3"><span>Call {call} · pricing snapshot</span><span>+0.002 USDC · 0x63e3…a5df</span></div>)}
              </div>
            </Card>
            <div>
              <Tag>02 — Nanopayments</Tag>
              <h2 className="heading-lg mt-5">Payments that <em className="serif">stream like data</em></h2>
              <p className="section-copy mt-5">Use off-chain signed payment messages and settle once on Arc. Agents can pay per request without paying the latency and cost of an onchain transaction for every single call.</p>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr,1.05fr]">
            <div>
              <Tag>03 — Audit & Reputation</Tag>
              <h2 className="heading-lg mt-5">Every transaction, <em className="serif">verifiable onchain</em></h2>
              <p className="section-copy mt-5">CreditLedger records a portable history of spending, service usage, and cross-chain movement. It gives every agent an auditable reputation trail that can be used for analytics, controls, and risk monitoring.</p>
            </div>
            <Card className="p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[12px] bg-[var(--bg)] p-4"><div className="text-[12px] text-[var(--text-faint)]">Total Spend</div><div className="mt-2 text-[28px] font-semibold">$84.2</div></div>
                <div className="rounded-[12px] bg-[var(--bg)] p-4"><div className="text-[12px] text-[var(--text-faint)]">Transactions</div><div className="mt-2 text-[28px] font-semibold">12,481</div></div>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ["nano", "Competitor Price Feed", "0.006 USDC", "#7B5CF0"],
                  ["escrow", "AI Report Generator", "0.500 USDC", "#C06020"],
                  ["bridge", "Treasury Route", "4.000 USDC", "#3B6AD4"],
                  ["nano", "Storage API", "0.014 USDC", "#7B5CF0"]
                ].map(([type, name, amount, color]) => (
                  <div key={`${type}-${name}`} className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-3 py-3 text-[13px] text-[var(--text-muted)]">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full px-2 py-1 text-[10px] font-medium uppercase" style={{ background: `${color}20`, color: color as string }}>{type}</span>
                      <span>{name}</span>
                    </div>
                    <span>{amount} · 0x63e3…a5df</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        <section className="border-y border-[var(--border)] bg-[var(--bg-card)]">
          <div className="content-wrap grid gap-6 py-7 md:grid-cols-4">
            {[
              ["50k+", "Active Agents"],
              ["$2.4m", "USDC Streamed"],
              ["99%", "Finality Rate"],
              ["18ms", "Settlement Time"]
            ].map(([value, label], index) => (
              <div key={label} className={`py-2 ${index < 3 ? "md:border-r md:border-[var(--border)]" : ""}`}>
                <div className="text-[38px] font-semibold tracking-[-0.03em]">{value}</div>
                <div className="text-[13px] text-[var(--text-muted)]">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="content-wrap py-20">
          <div className="mb-10 text-center">
            <Tag>Pricing</Tag>
            <h2 className="heading-lg mt-5">Choose your <em className="serif">agent stack</em></h2>
            <div className="mt-5 inline-flex rounded-full border border-[var(--border-card)] bg-white p-1">
              <button className="rounded-full bg-[var(--accent-light)] px-4 py-2 text-[13px] font-medium text-[var(--accent)]">Monthly</button>
              <button className="rounded-full px-4 py-2 text-[13px] text-[var(--text-muted)]">Annual</button>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="p-6">
              <h3 className="text-[24px] font-semibold">Starter</h3>
              <div className="mt-2 text-[40px] font-semibold tracking-[-0.03em]">$0</div>
              <p className="mt-2 text-[14px] text-[var(--text-muted)]">Prototype agent flows and try the Arc testnet stack.</p>
              <Button href="/dashboard" className="mt-6 w-full">Get Started — Free</Button>
              <div className="my-5 border-t border-[var(--border)]" />
              <div className="space-y-3 text-[14px] text-[var(--text-muted)]">
                <div>3 agents included</div>
                <div>Basic activity feed</div>
                <div>Marketplace access</div>
              </div>
            </Card>
            <div className="card bg-[var(--bg-dark)] p-6 text-white shadow-[var(--shadow-md)]">
              <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white">Most Popular</div>
              <h3 className="mt-5 text-[24px] font-semibold">Professional</h3>
              <div className="mt-2 text-[40px] font-semibold tracking-[-0.03em]">$60</div>
              <p className="mt-2 text-[14px] text-white/72">For teams running production-grade agent payment loops.</p>
              <Button href="#" className="mt-6 w-full bg-white text-[var(--bg-dark)] hover:bg-white/90">Launch Team Workspace</Button>
              <div className="my-5 border-t border-white/10" />
              <div className="space-y-3 text-[14px] text-white/72">
                <div>Unlimited live agents</div>
                <div>Nanopayment orchestration</div>
                <div>Escrow + audit trails</div>
              </div>
            </div>
            <Card className="p-6">
              <h3 className="text-[24px] font-semibold">Enterprise</h3>
              <div className="mt-2 text-[40px] font-semibold tracking-[-0.03em]">$150</div>
              <p className="mt-2 text-[14px] text-[var(--text-muted)]">Dedicated support, treasury routing, and custom controls.</p>
              <Button href="#" variant="ghost" className="mt-6 w-full">Talk to Sales</Button>
              <div className="my-5 border-t border-[var(--border)]" />
              <div className="space-y-3 text-[14px] text-[var(--text-muted)]">
                <div>Private deployments</div>
                <div>CCTP treasury routing</div>
                <div>Custom risk policies</div>
              </div>
            </Card>
          </div>
        </section>

        <section className="bg-[var(--bg-dark)] py-20 text-white">
          <div className="content-wrap text-center">
            <h2 className="heading-lg text-white">Deploy your first agent, <em className="serif text-[#8FD0B0]">in minutes.</em></h2>
            <p className="mx-auto mt-5 max-w-[620px] text-[16px] text-white/72">Sentryn handles the wallets, contracts, and payment rails. You define the task, set the budget, and watch it go.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a className="btn-primary bg-white text-[var(--bg-dark)] hover:bg-white/92" href="/dashboard">Start Building — Free</a>
              <a className="btn-ghost border-white/16 text-white hover:border-white/40 hover:bg-white/8" href="#">View on GitHub →</a>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-[var(--bg-dark)] py-5 text-white/72">
          <div className="content-wrap flex flex-col gap-4 text-[13px] lg:flex-row lg:items-center lg:justify-between">
            <div className="text-[24px] font-semibold text-white">sentryn<span className="text-[#8FD0B0]">.</span></div>
            <div className="flex flex-wrap gap-4">
              <a href="#">Docs</a>
              <a href="#">GitHub</a>
              <a href="#">Arc Explorer</a>
              <a href="#">Circle Console</a>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
            <div>© 2026 Sentryn</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
