import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";

import { LoadingScreen } from "@/components/cinematic/LoadingScreen";
import { SectionDivider } from "@/components/cinematic/SectionDivider";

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

export function MainExperience() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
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

    setTimeout(() => {
      setShowContent(true);
    }, 100);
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
            className="relative overflow-hidden bg-black text-white"
          >
            {/* Navigation */}
            <FloatingNavbar />

            {/* Sections */}
            <main className="w-full">
              {/* Hero */}
              <HeroSection />

              {/* Metrics */}
              <section className="w-full border-t border-white/5 border-b border-white/5 bg-black">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <MetricsBar />
                </div>
              </section>

              {/* WHY */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <WhySection />
                </div>
              </section>

              <SectionDivider text="Retail Excellence" />

              {/* RETAIL */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <RetailSection />
                </div>
              </section>

              <SectionDivider text="Luxury Experience" />

              {/* LUXURY */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <LuxurySection />
                </div>
              </section>

              <SectionDivider text="Culinary World" />

              {/* DINING */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <DiningSection />
                </div>
              </section>

              <SectionDivider text="Entertainment" />

              {/* ENTERTAINMENT */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <EntertainmentSection />
                </div>
              </section>

              <SectionDivider text="Events & Partnerships" />

              {/* EVENTS */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
                  <EventsSection />
                </div>
              </section>

              <SectionDivider />

              {/* CTA */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
                  <CTASection />
                </div>
              </section>

              {/* Footer */}
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}