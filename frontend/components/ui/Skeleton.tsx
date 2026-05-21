import { S } from "../../lib/styles";

export function Skeleton({ width = "100%", height = 16, borderRadius = 8 }: { width?: number | string; height?: number | string; borderRadius?: number }) {
  return <div className="shimmer" style={{ width, height, borderRadius, backgroundColor: "var(--accent-light)" }} />;
}
