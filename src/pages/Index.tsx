import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ImageCarousel from "@/components/ImageCarousel";
import CompanySection from "@/components/CompanySection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import ApplicationsSection from "@/components/ApplicationsSection";
import NewsSection from "@/components/NewsSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <CompanySection />
        <ProblemSolutionSection />
        <ImageCarousel />
        <AdvantagesSection />
        <ApplicationsSection />
        <NewsSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
