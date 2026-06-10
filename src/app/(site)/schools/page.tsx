import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Schools",
  description:
    "Explore Gateway School Complex (Preschool, Primary, JHS) and Trusted Gate High School — one complete educational journey.",
};

const schools = [
  {
    id: "gateway",
    name: "Gateway School Complex",
    tagline: "Foundation to Form 3",
    description:
      "Gateway School Complex provides the essential foundation of your child's education — from the wonder of early childhood through the rigour of junior high school.",
    image: images.campus,
    isOverview: true,
    divisions: null,
  },
  {
    id: "preschool",
    name: "Preschool",
    parent: "Gateway School Complex",
    description:
      "A warm, play-based environment where young minds discover the joy of learning through exploration, creativity, and guided discovery.",
    programs: [
      "Early literacy & numeracy",
      "Creative arts & music",
      "Social-emotional development",
      "Physical development & outdoor play",
    ],
    facilities: ["Child-safe classrooms", "Outdoor play areas", "Reading corners"],
    activities: ["Story time", "Art & craft", "Music & movement", "Nature walks"],
    image: images.preschool,
  },
  {
    id: "primary",
    name: "Primary School",
    parent: "Gateway School Complex",
    description:
      "Building strong academic foundations in literacy, mathematics, science, and social studies while nurturing curiosity and good study habits.",
    programs: [
      "GES-aligned core curriculum",
      "French language introduction",
      "ICT fundamentals",
      "Character education",
    ],
    facilities: ["Modern classrooms", "Computer lab", "Library access"],
    activities: ["Reading club", "Science fair", "Spelling bee", "Cultural day"],
    image: images.primary,
  },
  {
    id: "jhs",
    name: "Junior High School",
    parent: "Gateway School Complex",
    description:
      "Preparing students for BECE success and senior high school with rigorous academics, critical thinking, and personal development.",
    programs: [
      "BECE preparation",
      "Advanced mathematics & science",
      "Career guidance",
      "Leadership training",
    ],
    facilities: ["Science laboratories", "ICT centre", "Study halls"],
    activities: ["Debate society", "STEM club", "Prefect leadership", "Sports"],
    image: images.jhs,
  },
  {
    id: "shs",
    name: "Trusted Gate High School",
    parent: "Senior High School Division",
    description:
      "Our senior division offers advanced academic programmes, university preparation, and leadership development for tomorrow's changemakers.",
    programs: [
      "General Arts, Science & Business programmes",
      "WASSCE preparation",
      "University counselling",
      "Entrepreneurship & leadership",
    ],
    facilities: [
      "Advanced science labs",
      "Research library",
      "Boarding facilities",
      "Sports complex",
    ],
    activities: [
      "National Science & Maths Quiz",
      "Student government",
      "Community service",
      "Cultural festivals",
    ],
    image: images.shs,
  },
];

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        title="Our Schools"
        subtitle="One institution, four divisions — a seamless educational journey from age 3 to university."
        image={images.campus}
      />

      <div className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 space-y-24">
          {schools.map((school) => (
            <section key={school.id} id={school.id}>
              {school.isOverview ? (
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                    <Image
                      src={school.image}
                      alt={school.name}
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                  </div>
                  <div>
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                      {school.tagline}
                    </span>
                    <h2 className="mt-3 font-display text-4xl font-bold text-navy">
                      {school.name}
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-text">
                      {school.description}
                    </p>
                    <p className="mt-4 leading-relaxed text-text">
                      From Preschool through Junior High School, Gateway School
                      Complex ensures continuity of excellence, familiar faces,
                      and a shared culture of achievement that prepares students
                      seamlessly for Trusted Gate High School.
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <span className="text-sm font-medium text-primary">
                        {school.parent}
                      </span>
                      <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
                        {school.name}
                      </h2>
                      <p className="mt-3 max-w-2xl leading-relaxed text-text">
                        {school.description}
                      </p>
                    </div>
                    <Button href="/admissions" size="sm">
                      Apply Now
                    </Button>
                  </div>

                  <div className="grid gap-8 lg:grid-cols-2">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg">
                      <Image
                        src={school.image!}
                        alt={school.name}
                        fill
                        className="object-cover"
                        sizes="50vw"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                      {[
                        { title: "Academic Programs", items: school.programs! },
                        { title: "Facilities", items: school.facilities! },
                        { title: "Activities", items: school.activities! },
                      ].map((block) => (
                        <div
                          key={block.title}
                          className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5"
                        >
                          <h3 className="font-display text-lg font-bold text-navy">
                            {block.title}
                          </h3>
                          <ul className="mt-4 space-y-2">
                            {block.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-text"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
