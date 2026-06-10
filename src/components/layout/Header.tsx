"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "glass border-navy/8 shadow-sm shadow-navy/5"
          : "border-transparent bg-cream/80 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5">
        <Logo size="sm" />

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-hover rounded-md px-3 py-2 text-sm text-text-muted hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${siteConfig.phone}`}
            className="text-sm text-text-muted transition-colors hover:text-navy"
          >
            {siteConfig.phone}
          </a>
          <Button href="/admissions" size="sm">
            Apply
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-navy/10 px-3 py-2 text-sm font-medium text-navy transition-colors hover:border-gold/40 hover:bg-white lg:hidden"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-navy/8 bg-white/95 px-4 py-4 backdrop-blur-lg lg:hidden">
          <ul className="space-y-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base text-navy transition-colors hover:bg-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-navy/8 pt-4">
            <a
              href={`tel:${siteConfig.phone}`}
              className="block text-center text-sm text-text-muted"
            >
              {siteConfig.phone}
            </a>
            <Button href="/admissions" className="w-full">
              Apply for admission
            </Button>
            <Button href="/contact" variant="ghost" className="w-full">
              Book a visit
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
