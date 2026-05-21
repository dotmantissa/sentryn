import { ListingCard } from "../../../components/marketplace/ListingCard";
import { ListServiceModal } from "../../../components/marketplace/ListServiceModal";
import { fetchMarketplace } from "../../../lib/api";

export default async function MarketplacePage() {
  const listings = await fetchMarketplace();
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>Marketplace</div>
          <div style={{ marginTop: 8, fontSize: 14, color: "var(--text-muted)" }}>{listings.length} listings</div>
        </div>
        <ListServiceModal />
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        {["All", "Per Call", "Per Second", "Flat Fee", "Per MB"].map((item, index) => (
          <button key={item} style={index === 0 ? { background: "var(--cta)", color: "#fff", padding: "8px 16px", borderRadius: 999, border: "none" } : { background: "#fff", color: "var(--text-muted)", padding: "8px 16px", borderRadius: 999, border: "1px solid var(--border-card)" }}>{item}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
      </div>
    </div>
  );
}
