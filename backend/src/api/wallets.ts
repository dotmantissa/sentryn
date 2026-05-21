import { Router } from "express";
import { getUSDCBalance } from "../circle/wallets.js";
import { store } from "../state/store.js";

export function createWalletsRouter() {
  const router = Router();

  router.get("/:agentId/balance", async (req, res, next) => {
    try {
      const agent = store.getAgent(req.params.agentId);
      if (!agent) {
        res.status(404).json({ error: "Agent not found" });
        return;
      }
      const balance = await getUSDCBalance(agent.walletId);
      res.json({
        balance,
        spent: agent.spent.toFixed(6),
        remaining: Math.max(agent.budgetCeiling - agent.spent, 0).toFixed(6)
      });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
