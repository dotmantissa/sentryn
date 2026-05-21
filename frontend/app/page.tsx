import { BottomCTA } from "../components/landing/BottomCTA";
import { FeatureRow, LedgerMockup, NanopayMockup, WalletMockup } from "../components/landing/FeatureRow";
import { HeroSection } from "../components/landing/HeroSection";
import { LandingNav } from "../components/landing/LandingNav";
import { PoweredByStrip } from "../components/landing/PoweredByStrip";

export default function HomePage() {
  return (
    <main>
      <LandingNav />
      <HeroSection />
      <PoweredByStrip />
      <div id="features">
        <FeatureRow
          tag="01 — Agent Identity"
          headline="Every agent, its own"
          accentLine="onchain wallet"
          body="Sentryn provisions a dedicated Circle developer-controlled wallet for each agent you deploy. The agent holds USDC and can execute signed transactions — autonomously."
          bullets={[
            "Circle Wallets API — one wallet per agent, provisioned in seconds",
            "Configurable budget ceiling enforced both onchain and in the runtime",
            "Fund wallets via direct USDC transfer from your own wallet"
          ]}
          mockup={<WalletMockup />}
        />
        <FeatureRow
          reverse
          tag="02 — Nanopayments"
          headline="Payments that"
          accentLine="stream like data"
          body="Agents open off-chain payment channels and stream signed micropayments with each API call — paying fractions of a cent per request. The provider settles once on Arc, not per call."
          bullets={[
            "EIP-712 signed off-chain payment messages per API call",
            "Single onchain settlement at channel close — not per transaction",
            "Unused channel deposits auto-reclaimed by the agent after expiry"
          ]}
          mockup={<NanopayMockup />}
        />
        <FeatureRow
          tag="03 — Audit & Reputation"
          headline="Every transaction,"
          accentLine="verifiable onchain"
          body="Every payment an agent makes is appended to its CreditLedger — an immutable onchain record. Build agent reputation that travels across platforms."
          bullets={[
            "Append-only CreditLedger contract — tamper-proof audit trail",
            "Verifiable spend history usable as an agent credit passport",
            "Query spend by service, time range, or payment type"
          ]}
          mockup={<LedgerMockup />}
        />
      </div>
      <BottomCTA />
    </main>
  );
}
