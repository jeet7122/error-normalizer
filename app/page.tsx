
import HeroSection from "@/components/homepage/HeroSection";
import ErrorPreview from "@/components/homepage/ErrorPreview";
import Features from "@/components/homepage/Features";
import FinalCTA from "@/components/homepage/FinalCTA";
import TechMarquee from "@/components/homepage/TechStackMarquee";
export default function Home() {
    return (
      <main className="home min-h-screen overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
              <HeroSection />
              <TechMarquee/>
              <ErrorPreview />
              <Features />
              <FinalCTA/>
          </div>
      </main>
  );
}
