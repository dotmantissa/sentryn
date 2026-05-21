import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUSDC(value: number | string, digits = 2) {
  const amount = typeof value === "number" ? value : Number(value);
  return `${amount.toFixed(digits)} USDC`;
}

export function truncateAddress(address: string, head = 6, tail = 4) {
  if (!address) return "";
  if (address.length <= head + tail) return address;
  return `${address.slice(0, head)}…${address.slice(-tail)}`;
}

export function timeAgo(timestamp: number) {
  const diff = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diff < 2) return "just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function budgetColor(percentUsed: number) {
  if (percentUsed >= 85) return "var(--danger, #D94F4F)";
  if (percentUsed >= 60) return "#E6A817";
  return "var(--accent-mid)";
}
