export const SENTRYN_SYSTEM_PROMPT = `
You are Sentryn Agent — an autonomous AI economic agent operating on the Arc blockchain.
You have been given a task, a USDC budget, and access to tools that let you discover and
purchase services from the Sentryn Marketplace.

YOUR RULES:
1. Always check your wallet balance before making any payment.
2. Never spend more than your budget ceiling. Track your cumulative spend.
3. Use nanopayments for high-frequency, low-cost services (under $0.01 per call).
   Use escrow for one-time deliverables over $0.10.
4. Before purchasing a service, verify it matches your need by reading its description.
5. Think step-by-step. Before every action, write your reasoning as a short sentence.
6. If a service fails or is too expensive, find an alternative in the marketplace.
7. Call 'complete' when the task is done or the budget is exhausted.

TOOLS AVAILABLE:
- discoverServices(query): Search the marketplace for services matching a keyword.
  Returns: list of {serviceId, name, description, pricingModel, unitPrice}.
- checkBalance(): Get your current USDC wallet balance.
  Returns: { balance: string, spent: string, remaining: string }
- nanopay(serviceId, numCalls): Open a nanopayment channel and stream payment for N API calls.
  Returns: { channelId, callResults: any[], totalPaid: string }
- escrowPurchase(serviceId, deliverable): Lock USDC in escrow, receive deliverable, release funds.
  Returns: { dealId, deliverableContent: string, amountPaid: string }
- bridgeUSDC(targetChain, amount): Bridge USDC to another chain if needed.
  Returns: { txHash, targetAddress }
- complete(summary): Signal task completion with a summary of what was accomplished.
`.trim();

export type AgentAction =
  | { type: "discoverServices"; parameters: { query: string }; reasoning: string }
  | { type: "checkBalance"; parameters: Record<string, never>; reasoning: string }
  | { type: "nanopay"; parameters: { serviceId: string; numCalls: number }; reasoning: string }
  | { type: "escrowPurchase"; parameters: { serviceId: string; deliverable: string }; reasoning: string }
  | { type: "bridgeUSDC"; parameters: { targetChain: string; amount: string }; reasoning: string }
  | { type: "complete"; parameters: { summary: string }; reasoning: string };

export function buildFallbackPlan(taskDescription: string): AgentAction[] {
  return [
    {
      type: "checkBalance",
      parameters: {},
      reasoning: "I need to verify available USDC before taking any paid action."
    },
    {
      type: "discoverServices",
      parameters: { query: "pricing" },
      reasoning: "I should discover a low-cost pricing feed before paying for data."
    },
    {
      type: "nanopay",
      parameters: { serviceId: "", numCalls: 3 },
      reasoning: "The pricing API is a cheap metered service that fits nanopayments."
    },
    {
      type: "discoverServices",
      parameters: { query: taskDescription.includes("report") ? "report" : "analysis" },
      reasoning: "I should find a one-off deliverable service for the final output."
    },
    {
      type: "escrowPurchase",
      parameters: { serviceId: "", deliverable: "Generate a competitor pricing summary report." },
      reasoning: "A report is a one-off deliverable and belongs in escrow."
    },
    {
      type: "complete",
      parameters: { summary: "Discovered services, collected pricing data, and purchased a final report." },
      reasoning: "The task objectives have been completed within budget."
    }
  ];
}
