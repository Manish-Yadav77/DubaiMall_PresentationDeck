import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { retailEcosystem, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Marquee } from "@/components/ui/Marquee";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function RetailSection() {
  const { ref: gridRef, inView: gridInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: metricsRef, inView: metricsInView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="retail" className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-15">
        <VideoBackground src={mediaAssets.videos.mallTour} overlayOpacity={0.85} />
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            headline={retailEcosystem.headline}
            subheadline={retailEcosystem.subheadline}
          />

          {/* Category Grid */}
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-20">
            {retailEcosystem.categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={gridInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <GlassCard className="text-center">
                  <div className="text-3xl md:text-4xl mb-3">{cat.icon}</div>
                  <div className="text-lg md:text-xl font-display font-semibold text-white mb-1">
                    {cat.name}
                  </div>
                  <div className="text-2xl font-display text-accent-gold font-bold">
                    {cat.count}+
                  </div>
                  <div className="text-xs text-text-muted uppercase tracking-[0.15em] mt-1">
                    Outlets
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Occupancy & Growth */}
          <div ref={metricsRef} className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={metricsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="text-6xl md:text-7xl font-display font-bold text-gradient-gold">
                {retailEcosystem.occupancyRate}%
              </div>
              <div className="text-sm uppercase tracking-[0.2em] text-text-secondary mt-2">
                Occupancy Rate
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={metricsInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="hidden md:block w-[1px] h-20 bg-white/10"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={metricsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-6xl md:text-7xl font-display font-bold text-gradient-gold">
                +{retailEcosystem.growthRate}%
              </div>
              <div className="text-sm uppercase tracking-[0.2em] text-text-secondary mt-2">
                YoY Growth
              </div>
            </motion.div>
          </div>
        </div>

        {/* Brand Marquee */}
        <Marquee items={retailEcosystem.flagshipBrands} />
      </div>
    </section>
  );
}
