import Link from "next/link";
import { cn } from "../../lib/utils";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ children, href, variant = "primary", className, onClick, type = "button", disabled }: Props) {
  const classes = cn(variant === "primary" ? "btn-primary" : "btn-ghost", disabled && "opacity-50 pointer-events-none", className);
  if (href) return <Link href={href} className={classes}>{children}</Link>;
  return <button type={type} className={classes} onClick={onClick} disabled={disabled}>{children}</button>;
}
