import type { ServiceListing } from "../../lib/mock";
import { tokens } from "../../lib/tokens";
import { formatUSDC, truncateAddress } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

export function ListingCard({ listing }: { listing: ServiceListing }) {
  const color = tokens.pricingModel[listing.pricingModel];
  return (
    <Card className="p-5 hover:translate-y-[-1px] hover:shadow-[var(--shadow-md)]">
      <span className="inline-flex rounded-full px-3 py-1 text-[11px] font-medium" style={{ background: color.bg, color: color.color }}>
        {listing.pricingModel}
      </span>
      <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.03em]">{listing.name}</h3>
      <p className="mt-2 line-clamp-2 text-[14px] text-[var(--text-muted)]">{listing.description}</p>
      <div className="mt-6 text-[18px] font-semibold">{formatUSDC(listing.unitPrice, 3)} / unit</div>
      <div className="my-4 border-t border-[var(--border)]" />
      <div className="space-y-2 text-[13px] text-[var(--text-muted)]">
        <div>Provider: <span className="mono">{truncateAddress(listing.providerAddress)}</span></div>
        <div>Total revenue: ${listing.totalRevenue.toFixed(2)}</div>
      </div>
      <div className="mt-5 flex gap-3">
        <Button className="flex-1">Use in Agent</Button>
        <Button variant="ghost" className="flex-1">Details</Button>
      </div>
    </Card>
  );
}
