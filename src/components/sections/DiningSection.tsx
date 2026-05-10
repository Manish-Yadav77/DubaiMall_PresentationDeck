import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { diningLifestyle } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

export function DiningSection() {
  const { ref: venuesRef, inView: venuesInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: imagesRef, inView: imagesInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="dining" className="relative py-32 md:py-48 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-surface to-bg-primary" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          headline={diningLifestyle.headline}
          subheadline={diningLifestyle.subheadline}
        />

        {/* Image Gallery */}
        <div ref={imagesRef} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
          {diningLifestyle.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={imagesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="relative group overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={img}
                alt="Dining experience"
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-bg-primary/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Venue List */}
        <div ref={venuesRef} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={venuesInView ? { opacity: 1 } : { opacity: 0 }}
            className="text-center mb-12"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/70">Featured Venues</span>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {diningLifestyle.venues.map((venue, i) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={venuesInView ? { opacity: 1, x: 0 } : { opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <GlassCard className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-display font-semibold text-white">
                      {venue.name}
                    </div>
                    <div className="text-sm text-text-secondary font-light">
                      {venue.cuisine}
                    </div>
                  </div>
                  <span className={`text-xs uppercase tracking-[0.15em] px-3 py-1 rounded-full ${
                    venue.tier === "Ultra-Luxury"
                      ? "bg-accent-gold/20 text-accent-gold border border-accent-gold/30"
                      : venue.tier === "Luxury"
                      ? "bg-white/10 text-white/80 border border-white/10"
                      : "bg-white/5 text-white/50 border border-white/5"
                  }`}>
                    {venue.tier}
                  </span>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
