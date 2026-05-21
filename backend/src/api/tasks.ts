import { Router } from "express";
import { runAgent } from "../agent/runtime.js";
import { ActivityEmitter } from "../events/activityEmitter.js";
import { store } from "../state/store.js";

export function createTasksRouter(emitter: ActivityEmitter) {
  const router = Router();

  router.post("/:agentId/run", async (req, res, next) => {
    try {
      const agent = store.getAgent(req.params.agentId);
      if (!agent) {
        res.status(404).json({ error: "Agent not found" });
        return;
      }

      const task = store.createTask(agent.id, req.body.description || agent.taskDescription);
      store.updateAgent(agent.id, { status: "RUNNING" });
      store.updateTask(task.id, { status: "RUNNING", startedAt: new Date().toISOString() });

      void runAgent(
        {
          agentId: agent.id,
          walletId: agent.walletId,
          walletAddress: agent.walletAddress,
          budgetCeiling: agent.budgetCeiling,
          taskDescription: task.description,
          maxIterations: 10
        },
        emitter
      )
        .then(() => {
          store.updateTask(task.id, { status: "COMPLETED", completedAt: new Date().toISOString() });
        })
        .catch((error: Error) => {
          store.updateAgent(agent.id, { status: "PAUSED" });
          store.updateTask(task.id, { status: "FAILED", completedAt: new Date().toISOString(), result: error.message });
          emitter.emit(agent.id, {
            type: "ERROR",
            agentId: agent.id,
            message: error.message,
            timestamp: Date.now()
          });
        });

      res.status(202).json({ task });
    } catch (error) {
      next(error);
    }
  });

  router.get("/:agentId/history", (req, res) => {
    res.json({
      activities: store.listActivities(req.params.agentId),
      tasks: store.listTasks(req.params.agentId)
    });
  });

  return router;
}
