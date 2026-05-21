export async function bridgeUSDC(targetChain: string, amount: string) {
  return {
    txHash: `0xbridge${Date.now().toString(16)}`,
    targetAddress: targetChain,
    amount
  };
}

