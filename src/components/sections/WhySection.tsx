import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { whyThisProperty, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function WhySection() {
  const { ref: statsRef, inView: statsInView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const { ref: highlightsRef, inView: highlightsInView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section
      id="why"
      className="relative overflow-hidden py-24 md:py-36"
    >
      {/* Background Video */}
      <div className="absolute inset-0 opacity-10">
        <VideoBackground
          src={mediaAssets.videos.skyline}
          overlayOpacity={0.88}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          headline={whyThisProperty.headline}
          subheadline={whyThisProperty.subheadline}
        />

        {/* Stats */}
        <div
          ref={statsRef}
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
            lg:gap-8
            mt-16
            md:mt-24
          "
        >
          {whyThisProperty.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              animate={
                statsInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 50 }
              }
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard className="h-full p-7 md:p-8">
                <div className="flex flex-col h-full">
                  <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold leading-none mb-4">
                    {stat.metric}
                  </div>

                  <div className="text-xs md:text-sm uppercase tracking-[0.25em] text-white/90 mb-4">
                    {stat.label}
                  </div>

                  <div className="text-sm md:text-base text-text-secondary leading-relaxed font-light">
                    {stat.description}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Highlights */}
        <div
          ref={highlightsRef}
          className="max-w-5xl mx-auto mt-24 md:mt-32"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={
              highlightsInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="text-xs uppercase tracking-[0.35em] text-accent-gold/70">
              Strategic Location
            </span>
          </motion.div>

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-x-10
              gap-y-6
            "
          >
            {whyThisProperty.highlights.map((highlight, i) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  highlightsInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                }}
                className="
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  border
                  border-white/5
                  bg-white/[0.02]
                  px-5
                  py-5
                "
              >
                <span className="mt-2 w-2 h-2 rounded-full bg-accent-gold flex-shrink-0" />

                <span className="text-sm md:text-base text-text-secondary leading-relaxed font-light">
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