import { S } from "../../lib/styles";
import type { ServiceListing } from "../../lib/types";
import { formatUSDC, truncateAddress } from "../../lib/utils";
import { Button } from "../ui/Button";

export function ListingCard({ listing }: { listing: ServiceListing }) {
  return (
    <div style={{ ...S.card, padding: 22 }}>
      <div style={{ ...(S.pricingModel[listing.pricingModel] || {}), fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 4, textTransform: "uppercase", display: "inline-block" }}>{listing.pricingModel}</div>
      <div style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{listing.name}</div>
      <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 6 }}>{listing.description}</div>
      <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 14 }}>{formatUSDC(listing.unitPrice)} USDC / call</div>
      <div style={{ height: 1, background: "var(--border)", margin: "14px 0" }} />
      <div style={{ fontFamily: "monospace", fontSize: 11, color: "var(--text-faint)" }}>Provider: {truncateAddress(listing.providerAddress)}</div>
      <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Total revenue: ${listing.totalRevenue.toFixed(2)}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <Button size="sm">Use in Agent</Button>
        <Button size="sm" variant="ghost">Details</Button>
      </div>
    </div>
  );
}
