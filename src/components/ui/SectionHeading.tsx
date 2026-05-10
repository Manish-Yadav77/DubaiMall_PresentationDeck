import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionHeadingProps {
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  gold?: boolean;
}

export function SectionHeading({ headline, subheadline, align = "center", gold = true }: SectionHeadingProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <div ref={ref} className={`${align === "center" ? "text-center" : "text-left"} mb-16 md:mb-24`}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: 80 } : { width: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`h-[1px] bg-accent-gold mb-8 ${align === "center" ? "mx-auto" : ""}`}
      />
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] ${gold ? "text-gradient-gold" : "text-white"}`}
      >
        {headline}
      </motion.h2>
      {subheadline && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed font-light"
          style={align === "center" ? { marginLeft: "auto", marginRight: "auto" } : {}}
        >
          {subheadline}
        </motion.p>
      )}
    </div>
  );
}
