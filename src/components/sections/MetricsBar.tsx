import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { propertyMetrics } from "@/data/content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function MetricsBar() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-surface via-bg-primary to-bg-surface" />
      <div className="absolute inset-0 border-y border-white/5" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6">
          {propertyMetrics.map((metric) => (
            <AnimatedCounter
              key={metric.label}
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
              label={metric.label}
              duration={2500}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
