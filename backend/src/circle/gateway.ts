export async function routeTreasuryLiquidity(agentId: string, amount: string) {
  return {
    agentId,
    amount,
    status: "queued"
  };
}

