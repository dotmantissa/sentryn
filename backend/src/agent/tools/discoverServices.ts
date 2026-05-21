import { getMarketplaceListings } from "../../chain/contracts.js";

export async function discoverServices(query: string) {
  const all = await getMarketplaceListings();
  const lowered = query.toLowerCase();
  return all
    .filter((service) =>
      service.name.toLowerCase().includes(lowered) ||
      service.description.toLowerCase().includes(lowered)
    );
}
