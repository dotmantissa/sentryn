import crypto from "node:crypto";
import { Router } from "express";

const storage = new Map<string, string>();

export function createDemoServicesRouter() {
  const router = Router();

  router.post("/pricing/call", (req, res) => {
    const { channelId, cumulativeAmount, signature } = req.body;
    if (!channelId || !cumulativeAmount || !signature) {
      res.status(400).json({ error: "Missing payment proof" });
      return;
    }

    res.json({
      competitor: ["Acme", "Globex", "Initech"][Math.floor(Math.random() * 3)],
      price: Number((Math.random() * 40 + 10).toFixed(2))
    });
  });

  router.post("/pricing/settle", (_req, res) => {
    res.json({ settled: true });
  });

  router.post("/report/purchase", (req, res) => {
    const { dealId, deliverable } = req.body;
    if (!dealId) {
      res.status(400).json({ error: "Missing dealId" });
      return;
    }

    const content = `# Competitor Pricing Report\n\nDeliverable: ${deliverable}\n\n- Acme: $19.99\n- Globex: $21.49\n- Initech: $18.75\n\nRecommendation: maintain current pricing and monitor Acme daily.`;
    res.json({ content });
  });

  router.post("/storage/store", (req, res) => {
    const { channelId, cumulativeAmount, signature, data } = req.body;
    if (!channelId || !cumulativeAmount || !signature || !data) {
      res.status(400).json({ error: "Missing payment proof or data" });
      return;
    }

    const storageId = crypto.randomUUID();
    storage.set(storageId, String(data));
    res.json({ storageId });
  });

  return router;
}

