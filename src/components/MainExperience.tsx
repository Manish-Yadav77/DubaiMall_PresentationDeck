import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";
import { LoadingScreen } from "@/components/cinematic/LoadingScreen";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsBar } from "@/components/sections/MetricsBar";
import { WhySection } from "@/components/sections/WhySection";
import { RetailSection } from "@/components/sections/RetailSection";
import { LuxurySection } from "@/components/sections/LuxurySection";
import { DiningSection } from "@/components/sections/DiningSection";
import { EntertainmentSection } from "@/components/sections/EntertainmentSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";
import { SectionDivider } from "@/components/cinematic/SectionDivider";

export function MainExperience() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen onComplete={handleLoadingComplete} />

      {/* Main Content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Navigation */}
            <FloatingNavbar />

            {/* Sections */}
            <main className="relative">
              {/* Hero */}
              <HeroSection />

              {/* Metrics Bar */}
              <MetricsBar />

              {/* Why This Property */}
              <WhySection />

              <SectionDivider text="Retail Excellence" />

              {/* Retail Ecosystem */}
              <RetailSection />

              <SectionDivider text="Luxury Experience" />

              {/* Luxury */}
              <LuxurySection />

              <SectionDivider text="Culinary World" />

              {/* Dining */}
              <DiningSection />

              <SectionDivider text="Entertainment" />

              {/* Entertainment */}
              <EntertainmentSection />

              <SectionDivider text="Events & Partnerships" />

              {/* Events & Sponsorship */}
              <EventsSection />

              <SectionDivider />

              {/* Final CTA */}
              <CTASection />

              {/* Footer */}
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
