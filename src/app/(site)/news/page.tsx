import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { newsArticles, upcomingEvents } from "@/lib/content";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Latest news, updates, and upcoming events from Gateway School Complex and Trusted Gate High School.",
};

export default function NewsPage() {
  const featured = newsArticles.find((a) => a.featured)!;
  const recent = newsArticles.filter((a) => !a.featured);

  return (
    <>
      <PageHero
        title="News & Events"
        subtitle="Stay connected with the latest happenings across our campuses."
        image={images.campus}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-navy p-8 text-white sm:p-12">
            <span className="rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
              Featured
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-white/80">
              {featured.excerpt}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {featured.date}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5">
                {featured.category}
              </span>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-navy">
                Recent Updates
              </h2>
              <div className="mt-8 space-y-6">
                {recent.map((article) => (
                  <article
                    key={article.id}
                    className="group rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5 transition-shadow hover:shadow-xl"
                  >
                    <div className="flex items-center gap-3 text-sm text-text">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-navy group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text">
                      {article.excerpt}
                    </p>
                    <Link
                      href="#"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-navy"
                    >
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-navy">
                Upcoming Events
              </h2>
              <div className="mt-8 space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.title}
                    className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5"
                  >
                    <h3 className="font-display text-lg font-bold text-navy">
                      {event.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-2 text-sm text-text">
                      <Calendar className="h-4 w-4 text-primary" />
                      {event.date} · {event.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
