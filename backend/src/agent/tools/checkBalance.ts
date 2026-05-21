import { getUSDCBalance } from "../../circle/wallets.js";

export async function checkBalance(walletId: string, spent: number, budgetCeiling: number) {
  const balance = await getUSDCBalance(walletId);
  const remaining = Math.max(budgetCeiling - spent, 0).toFixed(6);
  return {
    balance,
    spent: spent.toFixed(6),
    remaining
  };
}
