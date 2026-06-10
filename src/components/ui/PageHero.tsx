import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative border-b border-navy/10 bg-navy py-16 sm:py-20">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            className="object-cover opacity-15"
            sizes="100vw"
            priority
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base text-white/70">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
