import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "navy" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-secondary text-navy shadow-sm shadow-secondary/20 hover:bg-secondary/90 hover:shadow-md hover:shadow-secondary/25 active:scale-[0.98]",
  secondary:
    "bg-secondary text-navy shadow-sm shadow-secondary/20 hover:bg-secondary/90 hover:shadow-md hover:shadow-secondary/25 active:scale-[0.98]",
  navy: "bg-navy text-white hover:bg-primary/90 shadow-sm hover:shadow-md active:scale-[0.98]",
  outline:
    "border border-white/50 bg-white/5 text-white backdrop-blur-sm hover:border-gold hover:bg-white/10 active:scale-[0.98]",
  ghost:
    "text-navy hover:bg-navy/5 hover:text-navy active:scale-[0.98]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-base font-medium",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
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
