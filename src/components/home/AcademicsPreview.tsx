import { academicsFeatures } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function AcademicsPreview() {
  return (
    <section className="section px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Academics"
          title="Strong teaching at every level"
          description="GES-aligned curriculum with STEM, ICT, and reading built in from the start."
        />

        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {academicsFeatures.map((feature) => (
            <li key={feature.title} className="surface surface-hover p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-navy">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Button href="/academics" variant="ghost">
            View full academics
          </Button>
        </div>
      </div>
    </section>
  );
}
