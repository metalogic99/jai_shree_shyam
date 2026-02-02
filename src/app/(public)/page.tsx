import BrandSection from "@/components/public/home/BrandSection";
import FeaturedProducts from "@/components/public/home/FeaturedProducts";
import Features from "@/components/public/home/Features";
import HeroSection from "@/components/public/home/HeroSection";
import Team from "@/components/public/home/Team";
import Testimonials from "@/components/public/home/Testimonials";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BrandSection />
      <Features />
      <FeaturedProducts />
      <Testimonials />
      <Team />
    </main>
  );
}
