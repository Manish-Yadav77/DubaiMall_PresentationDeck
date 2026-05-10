import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionHeadingProps {
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  gold?: boolean;
}

export function SectionHeading({
  headline,
  subheadline,
  align = "center",
  gold = true,
}: SectionHeadingProps) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`
        w-full
        max-w-6xl
        mx-auto
        px-6
        sm:px-8
        lg:px-12
        mb-16
        md:mb-24
        ${align === "center" ? "text-center" : "text-left"}
      `}
    >
      {/* Top Line */}
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: 90 } : { width: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          h-[2px]
          bg-accent-gold
          mb-6
          ${align === "center" ? "mx-auto" : ""}
        `}
      />

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{
          duration: 0.8,
          delay: 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          font-display
          font-bold
          tracking-tight
          leading-[0.95]

          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-7xl

          max-w-5xl

          ${align === "center" ? "mx-auto" : ""}

          ${gold ? "text-gradient-gold" : "text-white"}
        `}
        style={{
          textWrap: "balance",
        }}
      >
        {headline}
      </motion.h2>

      {/* Subheadline */}
      {subheadline && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`
            mt-6
            text-base
            sm:text-lg
            md:text-xl
            text-text-secondary
            leading-relaxed
            font-light

            max-w-3xl

            ${align === "center" ? "mx-auto" : ""}
          `}
        >
          {subheadline}
        </motion.p>
      )}
    </div>
  );
}