import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { useInView } from "react-intersection-observer";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
}

export function AnimatedCounter({ value, prefix = "", suffix = "", label, duration = 2000 }: AnimatedCounterProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const count = useAnimatedCounter(value, duration, 0, inView);

  return (
    <div ref={ref} className="text-center group">
      <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-gold tracking-tight">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm md:text-base text-text-secondary mt-2 uppercase tracking-[0.2em] font-light">
        {label}
      </div>
    </div>
  );
}
