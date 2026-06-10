"use client";

import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/content";
import { images } from "@/lib/images";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out for admissions, enquiries, or to schedule a campus visit."
        image={images.campus}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-navy">
                Get In Touch
              </h2>
              <p className="mt-4 text-text">
                Whether you&apos;re exploring admission options or have a
                question about our programmes, our team is ready to assist you.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  {
                    icon: Phone,
                    label: "Phone",
                    value: siteConfig.phone,
                    href: `tel:${siteConfig.phone}`,
                  },
                  {
                    icon: Phone,
                    label: "Admissions",
                    value: siteConfig.phoneAlt,
                    href: `tel:${siteConfig.phoneAlt}`,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    icon: Mail,
                    label: "Admissions Email",
                    value: siteConfig.admissionsEmail,
                    href: `mailto:${siteConfig.admissionsEmail}`,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: siteConfig.address,
                  },
                  {
                    icon: Clock,
                    label: "Office Hours",
                    value: "Mon – Fri: 7:30 AM – 4:30 PM",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-text hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-text">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-xl shadow-navy/5 ring-1 ring-navy/5">
              <h2 className="font-display text-2xl font-bold text-navy">
                Send a Message
              </h2>
              <form
                className="mt-6 space-y-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-navy">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-navy/10 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-navy">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-navy/10 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-navy">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-navy/10 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-navy">
                    Enquiry Type
                  </label>
                  <select className="w-full rounded-xl border border-navy/10 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20">
                    <option>Admission Enquiry</option>
                    <option>General Enquiry</option>
                    <option>School Visit Request</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-navy">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full resize-none rounded-xl border border-navy/10 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="How can we help you?"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-2xl shadow-xl ring-1 ring-navy/5">
            <div className="flex h-80 items-center justify-center bg-navy/5">
              <div className="text-center">
                <MapPin className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-3 font-display text-lg font-semibold text-navy">
                  {siteConfig.address}
                </p>
                <p className="mt-1 text-sm text-text">
                  Map integration available when backend is connected
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
