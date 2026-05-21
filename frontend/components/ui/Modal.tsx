"use client";

import { S } from "../../lib/styles";

export function Modal({
  open,
  onClose,
  children
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.35)", padding: 20 }}>
      <div style={{ ...S.card, boxShadow: "var(--shadow-md)", width: "100%", maxWidth: 480, padding: 32, position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "transparent", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: 20 }}>×</button>
        {children}
      </div>
    </div>
  );
}
