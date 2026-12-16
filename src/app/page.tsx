import { CollectionSection } from "@/components/CollectionSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MaterialSection } from "@/components/MaterialSection";
import { Navbar } from "@/components/Navbar";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ServiceStrip } from "@/components/ServiceStrip";
import { SizeGuideSection } from "@/components/SizeGuideSection";
import { StorySection } from "@/components/StorySection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MaterialSection />
        <StorySection />
        <ServiceStrip />
        <CollectionSection />
        <SizeGuideSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
