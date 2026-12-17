"use client";
import dynamic from "next/dynamic";
import UniverseNav from "@/components/UniverseNav";
import UniverseHero from "@/components/UniverseHero";
import UniverseAbout from "@/components/UniverseAbout";
import UniverseProjects from "@/components/UniverseProjects";
import UniverseSkills from "@/components/UniverseSkills";
import UniverseJourney from "@/components/UniverseJourney";
import UniverseContact from "@/components/UniverseContact";
import UniverseFooter from "@/components/UniverseFooter";

const Cursor         = dynamic(() => import("@/components/Cursor"),         { ssr: false });
const SmoothScroll   = dynamic(() => import("@/components/SmoothScroll"),   { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), { ssr: false });
const AIGuide        = dynamic(() => import("@/components/AIGuide"),        { ssr: false });
const GalaxySection  = dynamic(() => import("@/components/GalaxySection"),  { ssr: false });
const FloatingWA     = dynamic(() => import("@/components/FloatingWA"),     { ssr: false });

export default function Home() {
  const handleEnter = () => {
    document.getElementById("galaxy")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <UniverseNav />
      <main>
        <UniverseHero onEnter={handleEnter} />
        <GalaxySection />
        <UniverseAbout />
        <UniverseProjects />
        <UniverseSkills />
        <UniverseJourney />
        <UniverseContact />
      </main>
      <UniverseFooter />
      <AIGuide />
      <FloatingWA />
    </>
  );
}
