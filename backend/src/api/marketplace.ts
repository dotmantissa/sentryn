import { Router } from "express";
import { getMarketplaceListings } from "../chain/contracts.js";

export function createMarketplaceRouter() {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      res.json(await getMarketplaceListings());
    } catch (error) {
      next(error);
    }
  });

  return router;
}
