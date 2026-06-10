import { whyChoose } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChoose() {
  return (
    <section className="section border-t border-navy/8 bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why parents choose us"
          title="What you can expect"
          description="Clear standards, caring teachers, and results you can see."
        />

        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {whyChoose.map((item, i) => (
            <li
              key={item.title}
              className="surface-muted group p-5 sm:p-6"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="font-display text-2xl font-semibold text-navy/15 transition-colors group-hover:text-gold/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-navy sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
