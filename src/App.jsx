import { useState, useCallback } from "react";
import Header from "./components/Header";
import BottomTabBar from "./components/BottomTabBar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import DemoSection from "./components/DemoSection";
import BeforeAfter from "./components/BeforeAfter";
import ROICalculator from "./components/ROICalculator";
import ServicesGrid from "./components/ServicesGrid";
import Comparison from "./components/Comparison";
import RealEstateSpotlight from "./components/RealEstateSpotlight";
import ChatMockup from "./components/ChatMockup";
import SocialProof from "./components/SocialProof";
import HowItWorks from "./components/HowItWorks";
import WhyNexoraLabs from "./components/WhyNexoraLabs";
import FounderSection from "./components/FounderSection";
import Results from "./components/Results";
import Packages from "./components/Packages";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import QuoteModal from "./components/QuoteModal";

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [prefilledPackage, setPrefilledPackage] = useState(null);

  const openQuote = useCallback((pkgId = null) => {
    setPrefilledPackage(pkgId);
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <TrustBar />
        <DemoSection />
        <BeforeAfter />
        <ROICalculator />
        <ServicesGrid />
        <Comparison />
        <RealEstateSpotlight />
        <ChatMockup />
        <SocialProof />
        <HowItWorks />
        <WhyNexoraLabs />
        <FounderSection />
        <Results />
        <Packages onQuoteOpen={openQuote} />
        <FAQ />
        <FinalCTA onQuoteOpen={openQuote} />
      </main>
      <Footer />
      <BottomTabBar />
      <QuoteModal
        open={quoteOpen}
        onClose={closeQuote}
        prefilledPackage={prefilledPackage}
      />
    </>
  );
}
