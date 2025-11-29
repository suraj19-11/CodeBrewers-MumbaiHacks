import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Benefits from "@/components/Benefits";
import AboutUs from "@/components/AboutUs";
import DemoInstructions from "@/components/DemoInstructions";
import FAQ from "@/components/FAQ";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16 md:pt-20">
        <Hero />
        <div id="problem">
          <ProblemStatement />
        </div>
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <div id="features">
          <Features />
        </div>
        <Benefits />
        <div id="about">
          <AboutUs />
        </div>
        <DemoInstructions />
        <div id="faq">
          <FAQ />
        </div>
        <TrustSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
