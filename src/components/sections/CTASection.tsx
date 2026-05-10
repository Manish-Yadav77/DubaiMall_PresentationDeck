import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ctaContent, mediaAssets } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { VideoBackground } from "@/components/ui/VideoBackground";

export function CTASection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="cta" className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <VideoBackground src={mediaAssets.videos.marina} overlayOpacity={0.7} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12" ref={ref}>
        {/* Main CTA */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.8 }}
            className="h-[1px] bg-accent-gold mx-auto mb-8"
          />
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight"
          >
            {ctaContent.headline.split(". ")[0]}.
            <br />
            <span className="text-gradient-gold">{ctaContent.headline.split(". ")[1]}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-xl text-text-secondary font-light max-w-xl mx-auto"
          >
            {ctaContent.subheadline}
          </motion.p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {ctaContent.options.map((option, i) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }}
            >
              <GlassCard gold className="text-center h-full flex flex-col items-center">
                <div className="text-4xl mb-4">{option.icon}</div>
                <h3 className="text-xl font-display font-semibold text-white mb-3">
                  {option.title}
                </h3>
                <p className="text-sm text-text-secondary font-light leading-relaxed mb-6 flex-1">
                  {option.description}
                </p>
                <MagneticButton variant="outline" className="text-xs">
                  {option.action}
                </MagneticButton>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Final Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center"
        >
          <MagneticButton className="text-sm">
            Schedule a Presentation
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
