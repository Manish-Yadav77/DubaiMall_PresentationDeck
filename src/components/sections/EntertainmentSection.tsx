import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { entertainment, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function EntertainmentSection() {
  const { ref: gridRef, inView: gridInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="entertainment"
      className="relative overflow-hidden py-24 md:py-40"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-25">
        <VideoBackground
          src={mediaAssets.videos.aquarium}
          overlayOpacity={0.78}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 lg:px-12">
        <SectionHeading
          headline={entertainment.headline}
          subheadline={entertainment.subheadline}
        />

        {/* Featured Attraction */}
        <FeaturedAttraction attraction={entertainment.attractions[0]} />

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-14 md:mt-20"
        >
          {entertainment.attractions.slice(1).map((attraction, i) => (
            <motion.div
              key={attraction.name}
              initial={{ opacity: 0, y: 40 }}
              animate={
                gridInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 40 }
              }
              transition={{
                duration: 0.6,
                delay: i * 0.08,
              }}
            >
              <GlassCard gold className="h-full">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient-gold mb-1">
                  {attraction.metric}
                </div>

                <div className="text-[10px] md:text-xs uppercase tracking-[0.22em] text-accent-gold/60 mb-4">
                  {attraction.metricLabel}
                </div>

                <h3 className="text-xl font-display font-semibold text-white mb-3 leading-tight">
                  {attraction.name}
                </h3>

                <p className="text-sm md:text-[15px] text-text-secondary leading-relaxed font-light">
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

function FeaturedAttraction({
  attraction,
}: {
  attraction: typeof entertainment.attractions[0];
}) {
  const { ref, inView } = useInView({
    threshold: 0.25,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={
        inView
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 0.96 }
      }
      transition={{
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        relative overflow-hidden rounded-2xl
        min-h-[520px]
        sm:min-h-[560px]
        md:min-h-[620px]
        lg:min-h-[680px]
      "
    >
      {/* Video */}
      {attraction.videoUrl && (
        <VideoBackground
          src={attraction.videoUrl}
          overlayOpacity={0.45}
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-bg-primary/92 via-bg-primary/60 to-bg-primary/20 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-end">
        <div className="w-full max-w-2xl p-6 sm:p-8 md:p-12">
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-gradient-gold leading-none mb-3">
            {attraction.metric}
          </div>

          <div className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-accent-gold/70 mb-5">
            {attraction.metricLabel}
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-4">
            {attraction.name}
          </h3>

          <p className="text-sm sm:text-base md:text-lg text-text-secondary font-light leading-relaxed max-w-xl">
            {attraction.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}