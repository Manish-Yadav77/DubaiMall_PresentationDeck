import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 900),
      setTimeout(() => setPhase(3), 1700),
      setTimeout(() => onComplete(), 2200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-bg-primary flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, scale: phase >= 1 ? 1 : 0.8 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <div className="w-20 h-20 rounded-full border border-accent-gold/40 flex items-center justify-center">
              <span className="text-accent-gold font-display text-2xl font-bold">DM</span>
            </div>
          </motion.div>

          {/* Text */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: phase >= 1 ? 0 : 40, opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
                Dubai Mall
              </h1>
              <p className="text-xs uppercase tracking-[0.28em] text-accent-gold/60 mt-3">
                Interactive Experience
              </p>
            </motion.div>
          </div>

          {/* Loading bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: phase >= 2 ? 180 : phase >= 1 ? 100 : 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-[1px] bg-gradient-to-r from-transparent via-accent-gold to-transparent mt-12"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
