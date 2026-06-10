import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coreValues, leadership, timeline } from "@/lib/content";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the history, mission, vision, and leadership behind Gateway School Complex and Trusted Gate High School.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="A legacy of excellence, character, and community spanning over two decades in Ghana."
        image={images.campus}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Our Story
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
                School History
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-text">
                <p>
                  Founded in 1999, Gateway School Complex began with a simple
                  conviction: every Ghanaian child deserves access to world-class
                  education rooted in strong values and local identity.
                </p>
                <p>
                  What started as a preschool and primary school has grown into
                  a comprehensive institution serving over 2,400 students across
                  four divisions — culminating in Trusted Gate High School, our
                  senior secondary division launched in 2010.
                </p>
                <p>
                  Today, we stand as one of Ghana&apos;s most respected
                  independent schools, known for academic rigour, character
                  formation, and a nurturing community that parents trust.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={images.classroom}
                alt="Gateway School classroom"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl bg-primary/5 p-10 ring-1 ring-primary/10">
              <h2 className="font-display text-2xl font-bold text-navy">
                Our Mission
              </h2>
              <p className="mt-4 leading-relaxed text-text">
                To provide exceptional education that develops the whole child —
                intellectually, morally, socially, and physically — preparing
                students to lead with integrity and excel in a changing world.
              </p>
            </div>
            <div className="rounded-2xl bg-secondary/10 p-10 ring-1 ring-secondary/20">
              <h2 className="font-display text-2xl font-bold text-navy">
                Our Vision
              </h2>
              <p className="mt-4 leading-relaxed text-text">
                To be Ghana&apos;s most trusted educational institution —
                recognised for academic excellence, character development, and
                producing graduates who transform their communities and nations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Core Values"
            description="The principles that guide every lesson, interaction, and decision at Gateway."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-6 text-center shadow-lg shadow-navy/5 ring-1 ring-navy/5"
              >
                <h3 className="font-display text-lg font-bold text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Leadership"
            title="Meet Our Leaders"
            description="Experienced educators committed to your child's success."
            light
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {leadership.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20 font-display text-2xl font-bold text-secondary">
                  {leader.name.charAt(0)}
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-secondary">
                  {leader.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Campus"
            title="School Facilities"
            description="Modern infrastructure designed to support exceptional learning experiences."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Science Laboratories", image: images.lab },
              { title: "ICT & Computer Centre", image: images.stem },
              { title: "Library & Resource Centre", image: images.library },
              { title: "Sports Complex", image: images.sports },
            ].map((facility) => (
              <div
                key={facility.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 font-display text-lg font-semibold text-white">
                  {facility.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Growth"
            title="Timeline of Excellence"
            description="Key milestones in our journey of educational impact."
          />
          <div className="relative mt-14">
            <div className="absolute left-4 top-0 h-full w-px bg-primary/20 md:left-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="md:w-1/2" />
                  <div
                    className={`md:w-1/2 ${
                      i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <div className="ml-10 rounded-2xl bg-background p-6 ring-1 ring-navy/5 md:ml-0">
                      <span className="font-display text-2xl font-bold text-primary">
                        {item.year}
                      </span>
                      <p className="mt-2 text-text">{item.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 top-6 flex h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
