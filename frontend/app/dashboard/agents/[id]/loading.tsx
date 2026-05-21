import { Skeleton } from "../../../../components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-[14px]" />
        <Skeleton className="h-56 w-full rounded-[14px]" />
        <Skeleton className="h-72 w-full rounded-[14px]" />
      </div>
      <Skeleton className="h-[760px] w-full rounded-[14px]" />
    </div>
  );
}
