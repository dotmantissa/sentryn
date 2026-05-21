"use client";

export function Modal({
  open,
  title,
  children,
  onClose
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="card w-full max-w-[480px] bg-white p-6 shadow-[var(--shadow-md)]">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-[24px] font-semibold tracking-[-0.03em]">{title}</h3>
          <button onClick={onClose} className="text-[var(--text-muted)]">Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
