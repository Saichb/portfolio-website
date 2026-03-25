import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PhotoSection from "@/components/PhotoSection";
import DarkPremiumSkillsSection from "@/components/DarkPremiumSkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import TrainingSection from "@/components/TrainingSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DarkPremiumSkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <TrainingSection />
      <AchievementsSection />
      <EducationSection />
      <ContactSection /> 
      <Footer />
    </div>
  );
};

export default Index;
