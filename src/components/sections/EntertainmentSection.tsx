import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { entertainment, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function EntertainmentSection() {
  const { ref: gridRef, inView: gridInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="entertainment" className="relative py-32 md:py-48 overflow-hidden">
      {/* High energy video background */}
      <div className="absolute inset-0 opacity-25">
        <VideoBackground src={mediaAssets.videos.aquarium} overlayOpacity={0.75} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          headline={entertainment.headline}
          subheadline={entertainment.subheadline}
        />

        {/* Featured attraction - Aquarium */}
        <FeaturedAttraction attraction={entertainment.attractions[0]} />

        {/* Attractions Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {entertainment.attractions.slice(1).map((attraction, i) => (
            <motion.div
              key={attraction.name}
              initial={{ opacity: 0, y: 40 }}
              animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard gold className="h-full">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient-gold mb-1">
                  {attraction.metric}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-accent-gold/60 mb-4">
                  {attraction.metricLabel}
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-3">
                  {attraction.name}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed font-light">
                  {attraction.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedAttraction({ attraction }: { attraction: typeof entertainment.attractions[0] }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-2xl overflow-hidden aspect-[21/9] mb-4"
    >
      {attraction.videoUrl && (
        <VideoBackground
          src={attraction.videoUrl}
          overlayOpacity={0.4}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/90 via-bg-primary/40 to-transparent z-10" />
      <div className="relative z-20 h-full flex flex-col justify-end p-8 md:p-12">
        <div className="max-w-xl">
          <div className="text-5xl md:text-7xl font-display font-bold text-gradient-gold mb-2">
            {attraction.metric}
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-accent-gold/60 mb-4">
            {attraction.metricLabel}
          </div>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
            {attraction.name}
          </h3>
          <p className="text-text-secondary font-light leading-relaxed">
            {attraction.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
