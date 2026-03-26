import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import CausesSection from "@/components/CausesSection";
import GetInvolvedSection from "@/components/GetInvolvedSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <CausesSection />
      <GetInvolvedSection />
      <FooterSection />
    </div>
  );
};

export default Index;
