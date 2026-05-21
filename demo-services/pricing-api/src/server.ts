import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/call", (req, res) => {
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

app.post("/settle", (_req, res) => {
  res.json({ settled: true });
});

app.listen(3101, () => {
  console.log("Pricing API listening on http://localhost:3101");
});

