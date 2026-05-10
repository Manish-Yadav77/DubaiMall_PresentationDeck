import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
}

export function MagneticButton({ children, className = "", onClick, variant = "primary" }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.15, y: y * 0.15 });
  };

  const handleLeave = () => setPosition({ x: 0, y: 0 });

  const variants = {
    primary: "bg-accent-gold text-bg-primary hover:bg-accent-gold-light font-semibold",
    secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/10",
    outline: "bg-transparent text-accent-gold border border-accent-gold/50 hover:border-accent-gold hover:bg-accent-gold/5",
  };

  return (
    <motion.button
      ref={ref}
      className={`
        relative px-8 py-4 rounded-full text-sm uppercase tracking-[0.2em] 
        transition-colors duration-300 cursor-pointer
        ${variants[variant]}
        ${className}
      `}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
