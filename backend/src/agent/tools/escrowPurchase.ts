import crypto from "node:crypto";
import { ethers } from "ethers";
import { store } from "../../state/store.js";
import { callExternalAPI } from "./callExternalAPI.js";
import { env } from "../../config.js";
import { approveContract } from "../../circle/wallets.js";
import { getMarketplaceListings } from "../../chain/contracts.js";
import { writeContract } from "../../chain/arc.js";
import { toAgentIdBytes32 } from "../ids.js";

export async function escrowPurchase(agentId: string, walletId: string, serviceId: string, deliverable: string) {
  const dealId = `0x${crypto.randomBytes(32).toString("hex")}`;
  const listings = await getMarketplaceListings();
  const listing = listings.find((entry) => entry.serviceId === serviceId);
  if (!listing) {
    throw new Error(`Service ${serviceId} not found`);
  }

  await approveContract(walletId, env.AGENT_ESCROW_ADDRESS as string, listing.unitPrice);
  await writeContract("AgentEscrow", env.AGENT_ESCROW_ADDRESS as string, "createDeal", [
    dealId,
    toAgentIdBytes32(agentId),
    serviceId,
    listing.provider,
    ethers.parseUnits(listing.unitPrice, 6)
  ]);

  const result = await callExternalAPI<{ content: string }>(listing.endpointURL + "/purchase", {
    dealId,
    deliverable
  });

  const deliverableHash = ethers.keccak256(ethers.toUtf8Bytes(result.content));
  await writeContract("AgentEscrow", env.AGENT_ESCROW_ADDRESS as string, "submitDeliverable", [dealId, deliverableHash]);
  const releaseTx = await writeContract("AgentEscrow", env.AGENT_ESCROW_ADDRESS as string, "releaseFunds", [dealId]);
  const amount = Number(listing.unitPrice);

  store.addTransaction({
    agentId,
    serviceId,
    amount,
    txType: "escrow",
    txHash: releaseTx.txHash
  });

  return {
    dealId,
    deliverableContent: result.content,
    amountPaid: amount.toFixed(6),
    txHash: releaseTx.txHash
  };
}
