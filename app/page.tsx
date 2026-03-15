import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import ProgramsPreview from "@/components/sections/ProgramsPreview";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import ProfessionalImmersion from "@/components/sections/ProfessionalImmersion";
import GalleryShowcase from "@/components/sections/GalleryShowcase";
import MasterclassSection from "@/components/sections/MasterclassSection";
import VisitSection from "@/components/sections/VisitSection";
import BlogPreview from "@/components/sections/BlogPreview";
import CTASection from "@/components/sections/CTASection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <ProgramsPreview />
      <TestimonialSlider />
      <ProfessionalImmersion />
      <GalleryShowcase />
      <MasterclassSection />
      <VisitSection />
      <BlogPreview />
      <CTASection />
      <NewsletterSection />
    </main>
  );
}