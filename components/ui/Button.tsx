import { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}

const variantStyles = {
  primary:
    "bg-gold text-ink hover:bg-gold-light focus-visible:ring-gold-light",
  secondary:
    "border border-ink/20 text-ink hover:border-gold hover:text-gold-deep focus-visible:ring-gold",
  ghost:
    "text-paper hover:text-gold-light border border-paper/25 hover:border-gold-light focus-visible:ring-gold-light",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  external = false,
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variantStyles[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
