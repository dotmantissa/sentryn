import { cn } from "../../lib/utils";

export function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  return <span className={cn("status-pill", `status-${normalized}`)}>{status.replace("_", " ")}</span>;
}
