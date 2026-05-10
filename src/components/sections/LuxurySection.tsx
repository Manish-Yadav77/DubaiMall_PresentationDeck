import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { luxuryExperience } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LuxurySection() {
  return (
    <section id="luxury" className="relative py-32 md:py-48 overflow-hidden bg-bg-primary">
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 w-[1px] h-32 bg-gradient-to-b from-accent-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          headline={luxuryExperience.headline}
          subheadline={luxuryExperience.subheadline}
        />

        {/* Feature Cards - Editorial Layout */}
        <div className="space-y-24 md:space-y-40">
          {luxuryExperience.features.map((feature, i) => (
            <LuxuryFeature key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LuxuryFeature({ feature, index }: { feature: { title: string; description: string; image: string }; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const isReversed = index % 2 !== 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"} gap-8 md:gap-16 items-center`}
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? 60 : -60 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: isReversed ? 60 : -60 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-3/5 relative group"
      >
        <div className="relative overflow-hidden rounded-xl aspect-[16/10]">
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent" />
          {/* Gold border accent */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full md:w-2/5"
      >
        <div className="text-xs uppercase tracking-[0.3em] text-accent-gold/60 mb-4">
          0{index + 1}
        </div>
        <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
          {feature.title}
        </h3>
        <p className="text-text-secondary leading-relaxed text-lg font-light">
          {feature.description}
        </p>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 60 } : { width: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-[1px] bg-accent-gold/40 mt-8"
        />
      </motion.div>
    </div>
  );
}
