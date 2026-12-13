import HomeHero from "@/components/sections/HomeHero";
import StorySection from "@/components/sections/StorySection";
import HomeGallery from "@/components/sections/HomeGallery";
import ShowsSection from "@/components/sections/ShowsSection";
import FanExperienceSection from "@/components/sections/FanExperienceSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StorySection />
      <HomeGallery />
      <ShowsSection />
      <FanExperienceSection />
    </>
  );
}