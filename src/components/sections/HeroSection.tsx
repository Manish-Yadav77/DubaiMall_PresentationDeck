import { motion } from "framer-motion";
import { heroContent, mediaAssets } from "@/data/content";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const scrollToNext = () => {
    document.getElementById("why")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <VideoBackground
        src={mediaAssets.videos.hero}
        fallbackImage={mediaAssets.images.heroOverlay}
        overlayOpacity={0.65}
      />

      {/* Film grain overlay */}
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-6 md:px-12">
        {/* Pre-heading */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 120 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1px] bg-accent-gold mb-8"
        />

        {/* Main Headlines */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tight leading-[0.9] text-center"
          >
            {heroContent.headline[0]}
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold text-gradient-gold tracking-tight leading-[0.9] text-center"
          >
            {heroContent.headline[1]}
          </motion.h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 text-lg md:text-2xl text-white/60 font-light tracking-[0.15em] uppercase text-center"
        >
          {heroContent.subheadline}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-4 text-sm md:text-base text-accent-gold/70 font-light tracking-[0.25em] uppercase italic font-display"
        >
          {heroContent.tagline}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="mt-12"
        >
          <MagneticButton onClick={scrollToNext}>
            Explore the Destination
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-xs text-white/30 uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-accent-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
