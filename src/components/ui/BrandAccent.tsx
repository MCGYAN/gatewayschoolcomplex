import { cn } from "@/lib/utils";

const accentStyles = [
  "from-secondary to-accent",
  "from-primary to-navy",
  "from-accent to-secondary",
  "from-navy to-primary",
  "from-secondary to-primary",
];

interface BrandAccentProps {
  index?: number;
  label?: string;
  light?: boolean;
  featured?: boolean;
  className?: string;
}

export function BrandAccent({
  index = 0,
  label,
  light = false,
  featured = false,
  className,
}: BrandAccentProps) {
  const gradient = accentStyles[index % accentStyles.length];

  if (featured) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg",
            gradient,
            "text-sm font-bold text-white shadow-secondary/30"
          )}
        >
          TG
        </div>
        {label && (
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "h-10 w-1 shrink-0 rounded-full bg-gradient-to-b",
          gradient
        )}
      />
      {label && (
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs",
            light ? "text-secondary" : "text-accent"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
