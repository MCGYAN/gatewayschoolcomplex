import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "@/lib/content";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedGallery() {
  const featured = galleryItems.slice(0, 6);

  return (
    <section className="section px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title="Life at Gateway"
          description="Real moments from our campuses."
        />

        <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-14 sm:gap-3 lg:grid-cols-3">
          {featured.map((item) => (
            <figure
              key={item.title}
              className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-navy/8 transition-all hover:ring-gold/25 hover:shadow-lg hover:shadow-navy/10 sm:aspect-[4/3]"
            >
              <Image
                src={images.gallery[item.index]}
                alt={item.title}
                fill
                className="img-zoom object-cover"
                sizes="33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 bg-navy/70 px-3 py-2.5 opacity-90 backdrop-blur-sm transition-all group-hover:translate-y-0 group-hover:bg-navy/80">
                <p className="text-[10px] font-medium uppercase tracking-wide text-gold sm:text-xs">
                  {item.category}
                </p>
                <p className="text-xs font-medium text-white sm:text-sm">
                  {item.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center">
          <Link
            href="/gallery"
            className="link-hover text-sm font-medium text-navy"
          >
            View all photos
          </Link>
        </p>
      </div>
    </section>
  );
}
