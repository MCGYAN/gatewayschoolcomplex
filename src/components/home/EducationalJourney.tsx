import Link from "next/link";
import { journeySteps } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function EducationalJourney() {
  return (
    <section className="section px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How it works"
          title="Your child's path, step by step"
          description="Four divisions. One school. No gaps between early years and senior high."
        />

        <ol className="mt-10 space-y-3 sm:mt-14">
          {journeySteps.map((step, i) => (
            <li
              key={step.title}
              className={`group flex gap-4 rounded-xl p-5 transition-all sm:gap-6 sm:p-6 ${
                step.featured
                  ? "bg-navy text-white shadow-lg shadow-navy/15 ring-1 ring-gold/25 hover:shadow-xl hover:ring-gold/40"
                  : "surface surface-hover"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-transform group-hover:scale-105 ${
                  step.featured
                    ? "bg-gold text-navy"
                    : "bg-navy/8 text-navy"
                }`}
              >
                {step.featured ? "TG" : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-medium uppercase tracking-wide ${
                    step.featured ? "text-gold" : "text-gold"
                  }`}
                >
                  {step.subtitle}
                </p>
                <h3
                  className={`mt-1 font-display text-lg font-semibold sm:text-xl ${
                    step.featured ? "text-white" : "text-navy"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    step.featured ? "text-white/70" : "text-text-muted"
                  }`}
                >
                  {step.description}
                </p>
                {step.featured && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button href="/contact" size="sm">
                      Book a call
                    </Button>
                    <Link
                      href="/schools#shs"
                      className="inline-flex items-center text-sm font-medium text-gold transition-colors hover:text-white"
                    >
                      Learn about SHS →
                    </Link>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
