import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/content";
import { images } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative min-h-[72vh] sm:min-h-[85vh]">
      <Image
        src={images.hero}
        alt="Gateway School Complex campus"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20" />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-end px-4 pb-14 pt-28 sm:min-h-[85vh] sm:items-center sm:px-6 sm:pb-0 sm:pt-0">
        <div className="max-w-xl sm:glass-dark sm:rounded-2xl sm:p-10">
          <p className="text-sm font-medium tracking-wide text-white">
            Preschool to Senior High · {siteConfig.location}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[3.25rem]">
            {siteConfig.tagline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            One school, two connected institutions. Gateway builds the
            foundation. Trusted Gate prepares graduates for university.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href="/admissions"
              variant="outline"
              size="lg"
              className="border-2 border-white bg-white/15 text-white hover:bg-white hover:text-navy"
            >
              Apply for Admission
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Book a Visit
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
