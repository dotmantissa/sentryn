import crypto from "node:crypto";
import express from "express";
import cors from "cors";

const storage = new Map<string, string>();
const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.post("/store", (req, res) => {
  const { channelId, cumulativeAmount, signature, data } = req.body;
  if (!channelId || !cumulativeAmount || !signature || !data) {
    res.status(400).json({ error: "Missing payment proof or data" });
    return;
  }
  const storageId = crypto.randomUUID();
  storage.set(storageId, String(data));
  res.json({ storageId });
});

app.listen(3103, () => {
  console.log("Storage API listening on http://localhost:3103");
});

