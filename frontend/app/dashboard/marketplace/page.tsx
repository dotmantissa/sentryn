import { ListingCard } from "../../../components/marketplace/ListingCard";
import { ListServiceModal } from "../../../components/marketplace/ListServiceModal";
import { fetchMarketplace } from "../../../lib/api";

export default async function MarketplacePage() {
  const listings = await fetchMarketplace();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[34px] font-semibold tracking-[-0.03em]">Marketplace <span className="ml-2 rounded-full bg-[var(--accent-light)] px-3 py-1 text-[13px] text-[var(--accent)]">{listings.length}</span></h1>
          <p className="mt-2 text-[14px] text-[var(--text-muted)]">Autonomous services priced for nanopayments and escrow.</p>
        </div>
        <ListServiceModal />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {["All", "Per Call", "Per Second", "Flat Fee", "Per MB"].map((filter, index) => (
          <button key={filter} className={index === 0 ? "btn-primary px-4 py-2 text-[13px]" : "btn-ghost px-4 py-2 text-[13px]"}>{filter}</button>
        ))}
        <div className="ml-auto rounded-full border border-[var(--border-card)] bg-white px-4 py-2 text-[13px] text-[var(--text-muted)]">Sort: Most Popular</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
      </div>
    </div>
  );
}
