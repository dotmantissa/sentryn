import { S } from "../../lib/styles";

export function Tag({ children }: { children: React.ReactNode }) {
  return <span style={S.tag}>{children}</span>;
}
