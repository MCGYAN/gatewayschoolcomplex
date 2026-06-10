export function ValueStrip() {
  const points = [
    { title: "Preschool to SHS", detail: "One continuous journey" },
    { title: "2,400+ students", detail: "Four school divisions" },
    { title: "25+ years", detail: "Trusted in Ghana" },
  ];

  return (
    <section className="border-b border-navy/8 bg-white">
      <div className="mx-auto grid max-w-7xl divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {points.map((point) => (
          <div
            key={point.title}
            className="group px-6 py-5 text-center transition-colors hover:bg-cream sm:py-7"
          >
            <p className="font-display text-lg font-semibold text-navy transition-colors group-hover:text-primary">
              {point.title}
            </p>
            <p className="mt-1 text-sm text-text-muted">{point.detail}</p>
            <div className="rule-gold rule-gold-center mx-auto mt-3 w-0 transition-all duration-300 group-hover:w-8" />
          </div>
        ))}
      </div>
    </section>
  );
}
