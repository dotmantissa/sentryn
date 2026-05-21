import crypto from "node:crypto";
import { Router } from "express";
import { provisionAgentWallet, transferUSDC } from "../circle/wallets.js";
import { env } from "../config.js";
import { writeContract } from "../chain/arc.js";
import { store } from "../state/store.js";
import { toAgentIdBytes32 } from "../agent/ids.js";

export function createAgentsRouter() {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json(store.listAgents());
  });

  router.get("/:id", (req, res) => {
    const agent = store.getAgent(req.params.id);
    if (!agent) {
      res.status(404).json({ error: "Agent not found" });
      return;
    }
    res.json({
      ...agent,
      transactions: store.listTransactions(agent.id)
    });
  });

  router.post("/", async (req, res, next) => {
    try {
      const id = crypto.randomUUID();
      const { name, ownerId = "demo-user", budgetCeiling, taskDescription, autoFundAmount = 0 } = req.body;
      const wallet = await provisionAgentWallet(id);

      const agent = store.createAgent({
        id,
        name,
        ownerId,
        walletId: wallet.walletId,
        walletAddress: wallet.walletAddress,
        budgetCeiling: Number(budgetCeiling),
        taskDescription,
        metadataURI: `data:application/json,${encodeURIComponent(JSON.stringify({ name, taskDescription }))}`
      });

      if (env.AGENT_REGISTRY_ADDRESS) {
        await writeContract("AgentRegistry", env.AGENT_REGISTRY_ADDRESS, "registerAgent", [
          toAgentIdBytes32(id),
          wallet.walletAddress,
          BigInt(Math.round(Number(budgetCeiling) * 1_000_000)),
          agent.metadataURI || ""
        ]);
      }

      let funding;
      if (Number(autoFundAmount) > 0) {
        funding = await transferUSDC("treasury", wallet.walletAddress, String(autoFundAmount));
      }

      res.status(201).json({ agent, funding });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
