import express from "express";
import cors from "cors";
import { createAgentsRouter } from "./api/agents.js";
import { createDemoServicesRouter } from "./api/demoServices.js";
import { createMarketplaceRouter } from "./api/marketplace.js";
import { createTasksRouter } from "./api/tasks.js";
import { createWalletsRouter } from "./api/wallets.js";
import { ActivityEmitter } from "./events/activityEmitter.js";
import { store } from "./state/store.js";

type SocketLikeEmitter = {
  to: (room: string) => {
    emit: (event: string, payload: unknown) => void;
  };
};

export function createApp(io?: SocketLikeEmitter) {
  const app = express();
  const emitter = new ActivityEmitter(
    (io || {
      to: () => ({
        emit: () => {}
      })
    }) as never
  );

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/stats", (_req, res) => {
    res.json(store.getStats());
  });

  app.use("/api/agents", createAgentsRouter());
  app.use("/api/tasks", createTasksRouter(emitter));
  app.use("/api/marketplace", createMarketplaceRouter());
  app.use("/api/wallets", createWalletsRouter());
  app.use("/api/demo", createDemoServicesRouter());

  app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    res.status(500).json({
      error: error.message
    });
  });

  return app;
}
