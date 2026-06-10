"use client";

import { useState } from "react";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const active = testimonials[current];

  return (
    <section className="section border-t border-navy/10 bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Families say"
          title="In their own words"
        />

        <blockquote className="mt-10 text-center">
          <p className="font-display text-lg leading-relaxed text-navy sm:text-xl">
            &ldquo;{active.quote}&rdquo;
          </p>
          <footer className="mt-6">
            <p className="font-medium text-navy">{active.name}</p>
            <p className="text-sm text-text">{active.role}</p>
          </footer>
        </blockquote>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
            }
            className="surface px-3 py-1.5 text-sm text-navy hover:bg-background"
            aria-label="Previous"
          >
            Prev
          </button>
          <span className="text-sm text-text">
            {current + 1} / {testimonials.length}
          </span>
          <button
            type="button"
            onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
            className="surface px-3 py-1.5 text-sm text-navy hover:bg-background"
            aria-label="Next"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
