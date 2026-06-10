import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/content";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Logo size="sm" light href="/" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Gateway School Complex & Trusted Gate High School. Preschool
              through senior high in {siteConfig.location}.
            </p>
            <Link
              href="/admissions"
              className="mt-6 inline-flex rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-secondary/90 active:scale-[0.98] lg:hidden"
            >
              Apply for Admission
            </Link>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-hover link-hover-light text-sm text-white/75"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>{siteConfig.address}</li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="link-hover link-hover-light transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link-hover link-hover-light transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 hidden rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-secondary/90 active:scale-[0.98] lg:inline-flex"
            >
              Book a visit
            </Link>
            <p className="mt-3 text-xs text-white/50">
              Trusted Gate SHS enquiries welcome
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Gateway School Complex & Trusted Gate
            High School
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <Link href="/contact" className="link-hover link-hover-light">
              Privacy
            </Link>
            <Link href="/contact" className="link-hover link-hover-light">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
