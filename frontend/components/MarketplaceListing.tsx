export function MarketplaceListing({
  listing
}: {
  listing: {
    serviceId: string;
    name: string;
    description: string;
    pricingModel: string;
    unitPrice: string;
  };
}) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{listing.pricingModel}</p>
      <h3 className="mt-2 text-lg font-semibold">{listing.name}</h3>
      <p className="mt-2 text-sm text-slate-600">{listing.description}</p>
      <p className="mt-4 font-mono text-sm">{listing.unitPrice} USDC</p>
    </div>
  );
}

