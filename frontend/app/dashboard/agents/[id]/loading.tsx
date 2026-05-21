import { Skeleton } from "../../../../components/ui/Skeleton";

export default function Loading() {
  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1.1fr 0.9fr" }}>
      <div style={{ display: "grid", gap: 24 }}>
        <Skeleton width="100%" height={160} borderRadius={14} />
        <Skeleton width="100%" height={224} borderRadius={14} />
        <Skeleton width="100%" height={288} borderRadius={14} />
      </div>
      <Skeleton width="100%" height={760} borderRadius={14} />
    </div>
  );
}
