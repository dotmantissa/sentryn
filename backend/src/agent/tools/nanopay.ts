import crypto from "node:crypto";
import { ethers } from "ethers";
import { store } from "../../state/store.js";
import { callExternalAPI } from "./callExternalAPI.js";
import { approveContract, signTypedPaymentData } from "../../circle/wallets.js";
import { env } from "../../config.js";
import { getMarketplaceListings } from "../../chain/contracts.js";
import { writeContract } from "../../chain/arc.js";
import { toAgentIdBytes32 } from "../ids.js";

const typedDataTemplate = {
  types: {
    Payment: [
      { name: "channelId", type: "bytes32" },
      { name: "totalOwed", type: "uint256" },
      { name: "nonce", type: "uint256" }
    ]
  },
  primaryType: "Payment"
};

export async function nanopay(agentId: string, walletId: string, walletAddress: string, serviceId: string, numCalls: number) {
  const channelId = `0x${crypto.randomBytes(32).toString("hex")}`;
  const listings = await getMarketplaceListings();
  const listing = listings.find((entry) => entry.serviceId === serviceId);
  if (!listing) {
    throw new Error(`Service ${serviceId} not found`);
  }

  const deposit = Number(listing.unitPrice) * numCalls * 1.1;
  await approveContract(walletId, env.NANOPAYMENT_CHANNEL_ADDRESS as string, deposit.toFixed(6));
  await writeContract("NanopaymentChannel", env.NANOPAYMENT_CHANNEL_ADDRESS as string, "openChannel", [
    channelId,
    toAgentIdBytes32(agentId),
    serviceId,
    listing.provider,
    ethers.parseUnits(deposit.toFixed(6), 6),
    3600
  ]);

  const callResults = [];
  let cumulativeAmount = 0;

  for (let i = 0; i < numCalls; i++) {
    cumulativeAmount += Number(listing.unitPrice);
    const totalOwed = ethers.parseUnits(cumulativeAmount.toFixed(6), 6).toString();
    const signature = await signTypedPaymentData(walletId, {
      domain: {
        name: "SentrynNanopaymentChannel",
        version: "1",
        chainId: env.ARC_CHAIN_ID,
        verifyingContract: env.NANOPAYMENT_CHANNEL_ADDRESS as string
      },
      types: typedDataTemplate.types,
      primaryType: typedDataTemplate.primaryType,
      message: {
        channelId,
        totalOwed,
        nonce: i + 1
      }
    });

    const result = await callExternalAPI(listing.endpointURL + "/call", {
      channelId,
      cumulativeAmount: cumulativeAmount.toFixed(6),
      nonce: i + 1,
      signature,
      walletAddress
    });
    callResults.push(result);
  }

  const settleTx = await writeContract("NanopaymentChannel", env.NANOPAYMENT_CHANNEL_ADDRESS as string, "settleChannel", [
    channelId,
    ethers.parseUnits(cumulativeAmount.toFixed(6), 6),
    numCalls,
    await signTypedPaymentData(walletId, {
      domain: {
        name: "SentrynNanopaymentChannel",
        version: "1",
        chainId: env.ARC_CHAIN_ID,
        verifyingContract: env.NANOPAYMENT_CHANNEL_ADDRESS as string
      },
      types: typedDataTemplate.types,
      primaryType: typedDataTemplate.primaryType,
      message: {
        channelId,
        totalOwed: ethers.parseUnits(cumulativeAmount.toFixed(6), 6).toString(),
        nonce: numCalls
      }
    })
  ]);
  store.addTransaction({
    agentId,
    serviceId,
    amount: cumulativeAmount,
    txType: "nanopayment",
    txHash: settleTx.txHash
  });

  return {
    channelId,
    callResults,
    totalPaid: cumulativeAmount.toFixed(6),
    txHash: settleTx.txHash
  };
}
