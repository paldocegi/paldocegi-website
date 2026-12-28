import HeroSection from "@/components/sections/hero/HeroSection";
import NavSections from "@/components/sections/nav/NavSections";
import LogoMarqueeSection from "@/components/sections/logos/LogoMarqueeSection";
import { SITE } from "@/content/site";

export default function HomePage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <NavSections />
      <LogoMarqueeSection section={SITE.logoMarquee} />
    </main>
  );
}