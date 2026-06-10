import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academicsFeatures } from "@/lib/content";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Discover Gateway's modern curriculum, STEM education, ICT training, and academic support programmes.",
};

const sections = [
  {
    title: "Curriculum",
    content:
      "Our curriculum aligns with Ghana Education Service standards while integrating international best practices. From foundational literacy in preschool to advanced sciences at Trusted Gate High School, every programme is designed to challenge and inspire.",
  },
  {
    title: "Learning Approach",
    content:
      "We employ student-centred teaching methods that emphasise critical thinking, collaboration, and real-world application. Small class sizes ensure personalised attention, while project-based learning develops problem-solving skills.",
  },
  {
    title: "Assessment",
    content:
      "Continuous assessment, term examinations, and standardised test preparation form a comprehensive evaluation framework. Regular progress reports keep parents informed and students accountable.",
  },
  {
    title: "Technology Integration",
    content:
      "Digital tools and platforms are woven throughout our teaching. From interactive whiteboards in primary classrooms to research databases at the senior level, technology enhances learning without replacing quality instruction.",
  },
  {
    title: "Academic Support",
    content:
      "Remedial classes, peer tutoring, and dedicated office hours ensure no student is left behind. Our learning support team works with students who need additional help to reach their full potential.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academics"
        subtitle="Rigorous, relevant, and forward-thinking education that prepares students for Ghana and the world."
        image={images.classroom}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={images.stem}
                alt="STEM education at Gateway"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Excellence"
                title="Academic Programmes"
                description="Five pillars that define how we teach, learn, and grow."
                align="left"
              />
              <div className="mt-8 space-y-6">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h3 className="font-display text-xl font-bold text-navy">
                      {section.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-text">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Programmes"
            title="What We Offer"
            description="Comprehensive academic offerings across every division."
            light
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {academicsFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-white/10 bg-white/5 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
