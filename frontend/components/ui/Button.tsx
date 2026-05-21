import Link from "next/link";
import { S } from "../../lib/styles";

export function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  onClick,
  type = "button",
  fullWidth = false,
  style
}: {
  href?: string;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  fullWidth?: boolean;
  style?: React.CSSProperties;
}) {
  const base = size === "sm" ? (variant === "primary" ? S.btnSmPrimary : S.btnSmGhost) : (variant === "primary" ? S.btnPrimary : S.btnGhost);
  const merged = { ...base, width: fullWidth ? "100%" : undefined, ...(style || {}) };
  if (href) return <Link href={href} style={merged}>{children}</Link>;
  return <button type={type} onClick={onClick} style={merged}>{children}</button>;
}
