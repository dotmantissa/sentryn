import type React from "react";

export const S = {
  card: {
    background: "var(--bg-card)",
    border: "1px solid var(--border-card)",
    borderRadius: "14px",
    boxShadow: "var(--shadow)"
  } as React.CSSProperties,
  cardHover: {
    boxShadow: "var(--shadow-md)",
    transform: "translateY(-1px)"
  } as React.CSSProperties,
  btnPrimary: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "var(--cta)",
    color: "#fff",
    fontFamily: "var(--font-body)",
    fontSize: "14.5px",
    fontWeight: 500,
    padding: "11px 22px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    textDecoration: "none",
    transition: "background .18s, transform .12s",
    whiteSpace: "nowrap"
  } as React.CSSProperties,
  btnGhost: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "transparent",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    fontSize: "14.5px",
    fontWeight: 500,
    padding: "11px 22px",
    borderRadius: "8px",
    border: "1.5px solid var(--border-card)",
    cursor: "pointer",
    textDecoration: "none",
    transition: "border-color .18s, background .18s"
  } as React.CSSProperties,
  btnSmPrimary: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "var(--cta)",
    color: "#fff",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    fontWeight: 500,
    padding: "8px 16px",
    borderRadius: "7px",
    border: "none",
    cursor: "pointer",
    textDecoration: "none",
    transition: "background .18s",
    whiteSpace: "nowrap"
  } as React.CSSProperties,
  btnSmGhost: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "transparent",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    fontWeight: 500,
    padding: "8px 16px",
    borderRadius: "7px",
    border: "1.5px solid var(--border-card)",
    cursor: "pointer",
    textDecoration: "none",
    transition: "border-color .18s"
  } as React.CSSProperties,
  h1: { fontSize: "52px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em", color: "var(--text)" } as React.CSSProperties,
  h2: { fontSize: "42px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", color: "var(--text)" } as React.CSSProperties,
  h3: { fontSize: "32px", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.025em", color: "var(--text)" } as React.CSSProperties,
  serif: { fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 500, color: "var(--accent)" } as React.CSSProperties,
  label: { fontSize: "11.5px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: "var(--text-faint)" },
  muted: { fontSize: "16px", color: "var(--text-muted)", fontWeight: 300, lineHeight: 1.65 } as React.CSSProperties,
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "11.5px",
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    color: "var(--accent)",
    background: "var(--accent-light)",
    borderRadius: "20px",
    padding: "4px 12px"
  } as React.CSSProperties,
  feed: {
    reasoning: { background: "#F0F7FF", borderLeft: "2.5px solid #5B9FD4" },
    tool: { background: "#FAF5FF", borderLeft: "2.5px solid #9B72CF" },
    payment: { background: "#F0FBF5", borderLeft: "2.5px solid #4CAF82" },
    complete: { background: "#EDFAF4", borderLeft: "2.5px solid #2D6A4F" },
    error: { background: "#FEF2F2", borderLeft: "2.5px solid #E57373" },
    balance: { background: "var(--bg)", borderLeft: "2.5px solid var(--border-card)" }
  },
  status: {
    RUNNING: { background: "#E8F5EE", color: "#1F6B46" },
    IDLE: { background: "#F0F0F0", color: "#666" },
    PAUSED: { background: "#FFF8E8", color: "#B07A10" },
    ERROR: { background: "#FEF2F2", color: "#C0392B" },
    COMPLETED: { background: "#EAF0FF", color: "#2B5CB0" },
    BUDGET_EXHAUSTED: { background: "#FEF2F2", color: "#C0392B" }
  } as Record<string, React.CSSProperties>,
  pricingModel: {
    PerCall: { background: "#FAF5FF", color: "#7B5CF0" },
    PerSecond: { background: "#E8F0FF", color: "#3B6AD4" },
    FlatFee: { background: "#FFF3E8", color: "#C06020" },
    PerMB: { background: "#E8FAF5", color: "#0E7A5B" }
  } as Record<string, React.CSSProperties>
};
