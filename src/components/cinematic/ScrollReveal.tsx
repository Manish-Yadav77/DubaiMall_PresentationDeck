import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

export function ScrollReveal({ children, className = "", direction = "up" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const getInitialValue = () => {
    switch (direction) {
      case "up": return 60;
      case "down": return -60;
      case "left": return 60;
      case "right": return -60;
    }
  };

  const translateY = useTransform(
    scrollYProgress,
    [0, 0.4],
    direction === "up" || direction === "down" ? [getInitialValue(), 0] : [0, 0]
  );

  const translateX = useTransform(
    scrollYProgress,
    [0, 0.4],
    direction === "left" || direction === "right" ? [getInitialValue(), 0] : [0, 0]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y: translateY,
        x: translateX,
        opacity,
      }}
    >
      {children}
    </motion.div>
  );
}
