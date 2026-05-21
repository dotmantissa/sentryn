import { S } from "../../lib/styles";

export function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ ...S.card, ...(style || {}) }}>{children}</div>;
}
