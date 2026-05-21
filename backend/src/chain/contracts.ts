import { ethers } from "ethers";
import { env } from "../config.js";
import { readContract } from "./arc.js";

export type MarketplaceListing = {
  serviceId: string;
  provider: string;
  name: string;
  description: string;
  endpointURL: string;
  pricingModel: string;
  unitPrice: string;
  totalRevenue: string;
  active: boolean;
};

const pricingModels = ["PerCall", "PerSecond", "FlatFee", "PerMB"];

export async function getMarketplaceListings(): Promise<MarketplaceListing[]> {
  if (!env.SERVICE_MARKETPLACE_ADDRESS) {
    return [];
  }

  const [ids] = await readContract<[string[]]>(
    "ServiceMarketplace",
    env.SERVICE_MARKETPLACE_ADDRESS,
    "getAllListings",
    []
  );

  const listings = await Promise.all(
    ids.map(async (serviceId) => {
      const [listing] = await readContract<[{
        provider: string;
        name: string;
        description: string;
        endpointURL: string;
        model: bigint;
        unitPrice: bigint;
        active: boolean;
        totalRevenue: bigint;
      }]>("ServiceMarketplace", env.SERVICE_MARKETPLACE_ADDRESS as string, "getListingDetails", [serviceId]);

      return {
        serviceId,
        provider: listing.provider,
        name: listing.name,
        description: listing.description,
        endpointURL: listing.endpointURL,
        pricingModel: pricingModels[Number(listing.model)] || "PerCall",
        unitPrice: ethers.formatUnits(listing.unitPrice, 6),
        totalRevenue: ethers.formatUnits(listing.totalRevenue, 6),
        active: listing.active
      };
    })
  );

  return listings;
}

