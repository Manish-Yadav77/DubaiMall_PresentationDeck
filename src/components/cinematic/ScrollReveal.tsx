import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { inView } = useInView({
    triggerOnce: true,
    threshold: 0.12,
  });

  const getInitial = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 40 };

      case "down":
        return { opacity: 0, y: -40 };

      case "left":
        return { opacity: 0, x: 40 };

      case "right":
        return { opacity: 0, x: -40 };

      default:
        return { opacity: 0, y: 40 };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitial()}
      animate={
        inView
          ? {
              opacity: 1,
              x: 0,
              y: 0,
            }
          : getInitial()
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}