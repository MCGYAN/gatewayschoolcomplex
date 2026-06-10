import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
  href?: string;
  light?: boolean;
}

const sizes = {
  sm: { img: 40, className: "h-10 w-10" },
  md: { img: 48, className: "h-12 w-12" },
  lg: { img: 64, className: "h-16 w-16" },
};

export function Logo({
  size = "md",
  showText = true,
  className,
  href = "/",
  light = false,
}: LogoProps) {
  const { img, className: sizeClass } = sizes[size];

  const content = (
    <>
      <Image
        src="/logo.png"
        alt="Gateway School Complex"
        width={img}
        height={img}
        className={cn(
          sizeClass,
          "shrink-0 object-contain transition-transform group-hover:scale-105",
          className
        )}
        priority
      />
      {showText && (
        <div className="hidden sm:block">
          <p
            className={cn(
              "font-display text-lg font-bold leading-tight",
              light ? "text-white" : "text-navy"
            )}
          >
            Gateway School
          </p>
          <p className={cn("text-xs", light ? "text-white/55" : "text-text-muted")}>
            Complex & Trusted Gate HS
          </p>
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group flex items-center gap-3">
        {content}
      </Link>
    );
  }

  return <div className="group flex items-center gap-3">{content}</div>;
}
