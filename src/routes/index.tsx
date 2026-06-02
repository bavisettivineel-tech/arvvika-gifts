import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Categories } from "@/components/site/Categories";
import { FeaturedProducts } from "@/components/site/FeaturedProducts";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { ComboDeals } from "@/components/site/ComboDeals";
import { OccasionFinder } from "@/components/site/OccasionFinder";
import { Gallery } from "@/components/site/Gallery";
import { InstagramFeed } from "@/components/site/InstagramFeed";
import { LoyaltyBanner } from "@/components/site/LoyaltyBanner";
import { SplashScreen } from "@/components/site/SplashScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarvika Gift Articles — Personalised Gifts, Pan India Delivery" },
      { name: "description", content: "Premium customised gifts — photo frames, magic mirror lamps, LED name boards, custom mugs & cushions. Handcrafted in India, delivered with love." },
      { property: "og:title", content: "Aarvika Gift Articles" },
      { property: "og:description", content: "Where every gift tells your story." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <SplashScreen />
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <ComboDeals />
        <HowItWorks />
        <OccasionFinder />
        <Testimonials />
        <Gallery />
        <InstagramFeed />
        <LoyaltyBanner />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
