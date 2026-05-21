import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/purchase", (req, res) => {
  const { dealId, deliverable } = req.body;
  if (!dealId) {
    res.status(400).json({ error: "Missing dealId" });
    return;
  }

  const content = `# Competitor Pricing Report\n\nDeliverable: ${deliverable}\n\n- Acme: $19.99\n- Globex: $21.49\n- Initech: $18.75\n\nRecommendation: maintain current pricing and monitor Acme daily.`;
  res.json({ content });
});

app.listen(3102, () => {
  console.log("Report generator listening on http://localhost:3102");
});

