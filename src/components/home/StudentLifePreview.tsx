import Image from "next/image";
import { studentLifeItems } from "@/lib/content";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function StudentLifePreview() {
  return (
    <section className="section border-t border-navy/8 bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Student life"
          title="More than classrooms"
          description="Sports, debate, culture, clubs, and trips that build confidence."
        />

        <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-14 sm:gap-3 lg:grid-cols-3">
          {studentLifeItems.map((item, i) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-xl ring-1 ring-navy/8 transition-all hover:ring-gold/30 hover:shadow-lg hover:shadow-navy/10 ${
                i === 0
                  ? "col-span-2 aspect-[2/1] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[400px]"
                  : "aspect-[4/3]"
              }`}
            >
              <Image
                src={images[item.image]}
                alt={item.title}
                fill
                className="img-zoom object-cover"
                sizes={i === 0 ? "66vw" : "33vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent transition-opacity group-hover:from-navy/85" />
              <div className="absolute bottom-0 left-0 w-full p-3 sm:p-5">
                <div className="rule-gold mb-2 w-6 opacity-70 transition-all group-hover:w-10 group-hover:opacity-100" />
                <p className="font-display text-sm font-semibold text-white sm:text-lg">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button href="/student-life" variant="ghost">
            See student life
          </Button>
        </div>
      </div>
    </section>
  );
}
