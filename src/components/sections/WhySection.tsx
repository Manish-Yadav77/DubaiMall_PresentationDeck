import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { whyThisProperty, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function WhySection() {
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: highlightsRef, inView: highlightsInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="why" className="relative py-32 md:py-48">
      {/* Subtle background video */}
      <div className="absolute inset-0 opacity-20">
        <VideoBackground src={mediaAssets.videos.skyline} overlayOpacity={0.8} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          headline={whyThisProperty.headline}
          subheadline={whyThisProperty.subheadline}
        />

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {whyThisProperty.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard>
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-2">
                  {stat.metric}
                </div>
                <div className="text-sm uppercase tracking-[0.2em] text-white mb-3">
                  {stat.label}
                </div>
                <div className="text-sm text-text-secondary leading-relaxed font-light">
                  {stat.description}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Highlights */}
        <div ref={highlightsRef} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={highlightsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/70">Strategic Location</span>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {whyThisProperty.highlights.map((highlight, i) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, x: -20 }}
                animate={highlightsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-center gap-3 py-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold flex-shrink-0" />
                <span className="text-sm md:text-base text-text-secondary font-light">
                  {highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
