import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  gold?: boolean;
  hover?: boolean;
}

export function GlassCard({ children, className = "", gold = false, hover = true }: GlassCardProps) {
  return (
    <motion.div
      className={`
        ${gold ? "glass-gold" : "glass"} 
        rounded-2xl p-6 md:p-8
        ${hover ? "transition-all duration-500 hover:border-accent-gold/30 hover:bg-white/[0.07]" : ""}
        ${className}
      `}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
