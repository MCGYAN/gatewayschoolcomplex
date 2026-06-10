import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  const tag = label ?? eyebrow;

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {tag && (
        <p
          className={cn(
            "mb-2 text-xs font-semibold uppercase tracking-[0.12em]",
            light ? "text-gold" : "text-gold"
          )}
        >
          {tag}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "rule-gold mt-4",
          align === "center" && "rule-gold-center"
        )}
      />
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            light ? "text-white/70" : "text-text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
