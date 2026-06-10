import { Button } from "@/components/ui/Button";

export function AdmissionsCTA() {
  return (
    <section className="section px-4 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
          Ready to apply?
        </h2>
        <p className="mt-3 text-base text-text">
          Places are limited for the 2026/2027 year. Apply online or book a
          visit to walk the campus and meet our team.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/admissions" size="lg">
            Start application
          </Button>
          <Button href="/contact" variant="ghost" size="lg">
            Book a visit
          </Button>
        </div>
      </div>
    </section>
  );
}
