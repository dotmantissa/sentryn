import { MarketplaceListing } from "../../../components/MarketplaceListing";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";

async function getMarketplace() {
  const response = await fetch(`${backendUrl}/api/marketplace`, { cache: "no-store" });
  if (!response.ok) {
    return [];
  }
  return response.json();
}

export default async function MarketplacePage() {
  const listings = await getMarketplace();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-4xl font-bold">Marketplace</h1>
      <p className="mt-3 text-slate-600">Autonomous services priced for nanopayments and escrow.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {listings.map((listing: { serviceId: string; name: string; description: string; pricingModel: string; unitPrice: string }) => (
          <MarketplaceListing key={listing.serviceId} listing={listing} />
        ))}
      </div>
    </main>
  );
}
