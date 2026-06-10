import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/content";

export function TrustedGateCTA() {
  return (
    <section className="px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 ring-1 ring-gold/20 transition-shadow hover:shadow-2xl hover:shadow-navy/20 sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Senior High School
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Trusted Gate High School
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              University preparation, WASSCE excellence, and leadership for
              students completing their journey at Gateway.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                Book a call
              </Button>
              <Button
                href="/admissions"
                variant="outline"
                size="lg"
                className="border-white/30"
              >
                Apply to Trusted Gate
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/45">
              Or call{" "}
              <a
                href={`tel:${siteConfig.phoneAlt}`}
                className="font-medium text-gold transition-colors hover:text-white"
              >
                {siteConfig.phoneAlt}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
