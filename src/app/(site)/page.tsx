import { Hero } from "@/components/home/Hero";
import { ValueStrip } from "@/components/home/ValueStrip";
import { TrustStats } from "@/components/home/TrustStats";
import { EducationalJourney } from "@/components/home/EducationalJourney";
import { TrustedGateCTA } from "@/components/home/TrustedGateCTA";
import { WhyChoose } from "@/components/home/WhyChoose";
import { AcademicsPreview } from "@/components/home/AcademicsPreview";
import { StudentLifePreview } from "@/components/home/StudentLifePreview";
import { FeaturedGallery } from "@/components/home/FeaturedGallery";
import { Testimonials } from "@/components/home/Testimonials";
import { AdmissionsCTA } from "@/components/home/AdmissionsCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <TrustStats />
      <EducationalJourney />
      <TrustedGateCTA />
      <WhyChoose />
      <AcademicsPreview />
      <StudentLifePreview />
      <FeaturedGallery />
      <Testimonials />
      <AdmissionsCTA />
    </>
  );
}
