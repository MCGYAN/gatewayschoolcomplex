import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Student Life",
  description:
    "Sports, clubs, cultural activities, leadership programmes, and more at Gateway School Complex and Trusted Gate High School.",
};

const lifeSections = [
  {
    title: "Sports",
    description:
      "Football, athletics, basketball, volleyball, and more — our sports programme builds fitness, teamwork, and competitive spirit.",
    image: images.sports,
  },
  {
    title: "Clubs",
    description:
      "From robotics and coding to drama and environmental conservation, students explore passions beyond the curriculum.",
    image: images.clubs,
  },
  {
    title: "Events",
    description:
      "Annual sports day, cultural heritage week, graduation ceremonies, and inter-house competitions bring our community together.",
    image: images.culture,
  },
  {
    title: "Leadership Programs",
    description:
      "Prefect systems, student councils, and mentorship programmes develop confident, ethical leaders at every level.",
    image: images.leadership,
  },
  {
    title: "Cultural Activities",
    description:
      "Celebrating Ghanaian heritage through music, dance, art, and language — fostering pride in identity and diversity.",
    image: images.culture,
  },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        title="Student Life"
        subtitle="A vibrant community where learning extends beyond the classroom into every corner of campus life."
        image={images.sports}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Experience"
            title="Life Beyond Academics"
            description="Gateway students don't just study — they compete, create, lead, and celebrate together."
          />

          <div className="mt-16 space-y-16">
            {lifeSections.map((section, i) => (
              <div
                key={section.title}
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-2xl shadow-xl ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={section.image}
                    alt={section.title}
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="font-display text-3xl font-bold text-navy">
                    {section.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-text">
                    {section.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Gallery"
            title="Moments That Matter"
            description="Snapshots from sports fields, stages, and celebrations across our campuses."
          />
          <div className="mt-12">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  );
}
