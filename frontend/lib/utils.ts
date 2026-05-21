export const formatUSDC = (n: number | string): string => {
  const v = typeof n === "string" ? parseFloat(n) : n;
  return isNaN(v) ? "0.00" : v.toFixed(v < 0.01 ? 4 : v < 1 ? 3 : 2);
};

export const truncateAddress = (addr: string): string => addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "";

export const timeAgo = (timestamp: number): string => {
  const diff = (Date.now() - timestamp) / 1000;
  if (diff < 5) return "just now";
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

export const cn = (...classes: (string | undefined | false)[]): string => classes.filter(Boolean).join(" ");
