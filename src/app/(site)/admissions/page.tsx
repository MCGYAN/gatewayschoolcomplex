import type { Metadata } from "next";
import { CheckCircle, FileText, Calendar, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply to Gateway School Complex or Trusted Gate High School. Learn about our admission process and requirements.",
};

const steps = [
  {
    icon: FileText,
    title: "Submit Application",
    description:
      "Complete the online application form with student and parent details.",
  },
  {
    icon: Calendar,
    title: "Schedule Assessment",
    description:
      "Book an entrance assessment and campus tour at your convenience.",
  },
  {
    icon: Users,
    title: "Interview & Review",
    description:
      "Meet with our admissions team for a brief family interview.",
  },
  {
    icon: CheckCircle,
    title: "Receive Offer",
    description:
      "Successful applicants receive an offer letter and enrollment package.",
  },
];

const requirements = [
  "Completed application form",
  "Birth certificate (copy)",
  "Previous school report cards / transcripts",
  "Passport-sized photographs (2)",
  "Immunisation records (Preschool & Primary)",
  "BECE results (for SHS applicants)",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        subtitle="Join a community where your child's potential is recognised, nurtured, and celebrated."
        image={images.graduation}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              2026/2027 Academic Year
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              How to Apply
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text">
              Our admissions process is straightforward and designed to help us
              understand your child while giving you a clear picture of life at
              Gateway.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl bg-white p-8 text-center shadow-lg shadow-navy/5 ring-1 ring-navy/5"
              >
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-bold text-white">
                  Step {i + 1}
                </span>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-navy">
                Required Documents
              </h2>
              <p className="mt-4 text-text">
                Please prepare the following documents when applying. Additional
                requirements may apply based on the division.
              </p>
              <ul className="mt-8 space-y-3">
                {requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-text">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-primary p-10 text-white">
              <h2 className="font-display text-2xl font-bold">
                Start Your Application
              </h2>
              <p className="mt-4 text-white/80">
                Places are limited across all divisions. We encourage early
                application to secure your child&apos;s place for the upcoming
                academic year.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  Apply For Admission
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  Book A School Visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-secondary/10 p-10 text-center ring-1 ring-secondary/20 lg:p-16">
            <h2 className="font-display text-3xl font-bold text-navy">
              Open Days & Campus Tours
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text">
              Experience Gateway firsthand. Walk our campuses, meet our teachers,
              and see why families choose us. Tours are available by appointment
              throughout the year.
            </p>
            <Button href="/contact" className="mt-8">
              Schedule a Visit
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
