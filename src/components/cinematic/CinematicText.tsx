import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface CinematicTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerChildren?: number;
}

export function CinematicText({ text, className = "", delay = 0, staggerChildren = 0.03 }: CinematicTextProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      variants={container}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={child}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
