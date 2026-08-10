import { Nav } from "@/components/brand/Nav";
import { Footer } from "@/components/brand/Footer";
import { Hero } from "@/components/landing/Hero";
import { TrustBar } from "@/components/landing/TrustBar";
import { DualAudience } from "@/components/landing/DualAudience";
import { ExperienceGap } from "@/components/landing/ExperienceGap";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LiveProjects } from "@/components/landing/LiveProjects";
import { ProofPortfolio } from "@/components/landing/ProofPortfolio";
import { SuccessStories } from "@/components/landing/SuccessStories";
import { MobileApp } from "@/components/applications/MobileApp";
import { ProofPassport } from "@/components/applications/ProofPassport";
import { Waitlist } from "@/components/landing/Waitlist";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <DualAudience />
        <ExperienceGap />
        <HowItWorks />
        <LiveProjects />
        <ProofPortfolio />
        <MobileApp />
        <ProofPassport />
        <SuccessStories />
        <Waitlist />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
