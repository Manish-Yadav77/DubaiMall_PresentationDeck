import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionDividerProps {
  text?: string;
}

export function SectionDivider({
  text,
}: SectionDividerProps) {
  const { ref, inView } = useInView({
    threshold: 0.4,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className="
        relative

        flex
        items-center
        justify-center

        py-10
        md:py-14
      "
    >
      {/* Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          absolute

          w-full
          max-w-sm

          h-px

          bg-gradient-to-r
          from-transparent
          via-accent-gold/25
          to-transparent
        "
      />

      {/* Text */}
      {text && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.35,
          }}
          className="
            relative
            z-10

            px-5

            bg-bg-primary

            text-[10px]
            md:text-[11px]

            uppercase
            tracking-[0.35em]

            text-accent-gold/45
          "
        >
          {text}
        </motion.span>
      )}
    </div>
  );
}