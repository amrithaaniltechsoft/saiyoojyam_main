import type { Metadata } from "next";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { ProprietorSection } from "@/components/home/ProprietorSection";
import {
  AboutHeroSection,
  AboutIntroSection,
  AboutPropertiesSection,
  AboutKeyHighlightsSection,
  AboutMissionVisionSection,
  AboutSpecialitiesSection,
  AboutNeighbourhoodSection,
  AboutOfficeContactSection,
  AboutCtaSection,
} from "@/components/about";
import { constructMetadataById } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  // Fetch meta title, meta description, and meta keyword from saiyoojyam_seo table where id = 2 (no fallback content)
  return constructMetadataById(2);
}

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased flex flex-col justify-between overflow-x-hidden">
      {/* Global Header */}
      <Header />

      <main className="w-full flex-grow pt-0">
        {/* 1. Hero Banner */}
        <AboutHeroSection />

        {/* 2. Role of Hostel Accommodation */}
        <AboutIntroSection />

        {/* 3. Saiyoojyam Properties Network */}
        <AboutPropertiesSection />

        {/* 4. Key Highlights & Facilities */}
        <AboutKeyHighlightsSection />

        {/* 5. Purpose & Commitment (Mission & Vision) */}
        <AboutMissionVisionSection />

        {/* 6. Specialities Grid */}
        <AboutSpecialitiesSection />

        {/* 7. Meet The Proprietor */}
        <ProprietorSection />

        {/* 8. Neighbourhood Facilities */}
        <AboutNeighbourhoodSection />

        {/* 9. Office Contact & Location */}
        <AboutOfficeContactSection />

        {/* 10. Bottom Call to Action */}
        <AboutCtaSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
