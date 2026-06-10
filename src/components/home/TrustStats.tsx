"use client";

import { stats } from "@/lib/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function TrustStats() {
  return (
    <section className="bg-cream px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="surface surface-hover group bg-white px-4 py-6 text-center sm:px-6 sm:py-8"
          >
            <p className="font-display text-2xl font-semibold text-navy transition-colors group-hover:text-primary sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <div className="rule-gold rule-gold-center mx-auto mt-3 opacity-40 transition-opacity group-hover:opacity-100" />
            <p className="mt-2 text-xs text-text-muted sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
