import HeroSection from "@/components/sections/HeroSection";
import VideoSection from "@/components/sections/VideoSection";
import FeaturedCombo from "@/components/sections/FeaturedCombo";
import BestSellers from "@/components/sections/BestSellers";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BestSellers />
      <VideoSection />
      <FeaturedCombo />
      <Testimonials />
      <FAQ />
    </>
  );
}
