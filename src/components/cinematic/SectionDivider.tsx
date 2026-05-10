import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionDividerProps {
  text?: string;
}

export function SectionDivider({ text }: SectionDividerProps) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  return (
    <div ref={ref} className="relative py-16 md:py-24 flex items-center justify-center">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent"
      />
      {text && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-10 px-6 bg-bg-primary text-xs uppercase tracking-[0.4em] text-accent-gold/40"
        >
          {text}
        </motion.span>
      )}
    </div>
  );
}
