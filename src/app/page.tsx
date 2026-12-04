import { site } from "@/data/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { VillaOverviewSection } from "@/components/VillaOverviewSection";
import { VillaSpecsSection } from "@/components/VillaSpecsSection";
import { PricingSection } from "@/components/PricingSection";
import { BookingPlanner } from "@/components/BookingPlanner";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { LocationReviewsSection } from "@/components/LocationReviewsSection";
import { BlogPreviewSection } from "@/components/BlogPreviewSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <SiteHeader />
      <main>
        {/* 1. Modern Tropical Minimalist Hero + Identical-Villa Clarity */}
        <HeroSection />

        {/* 2. Identical Villa 1 & 2 Guarantee + 1-Villa vs 2-Villa Modes */}
        <VillaOverviewSection />

        {/* 3. Single Source of Truth: Pool, Party, 3 Bedrooms & Kitchen */}
        <VillaSpecsSection />

        {/* 4. Clear Visual Hierarchy: ฿6,990 vs ฿7,990 + Unified Freebies Strip */}
        <PricingSection />

        {/* 5. Smart Price Calculator & Instant LINE Booking (Elevated for Mobile) */}
        <BookingPlanner />

        {/* 6. Real Photo Gallery with Category Filter & Lightbox */}
        <GalleryLightbox images={site.gallery} />

        {/* 7. Google Maps Location & Authentic External Reviews */}
        <LocationReviewsSection />

        {/* 8. Local Travel Guide & SEO Blog Preview */}
        <BlogPreviewSection />

        {/* 9. Essential Non-Redundant FAQ */}
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
