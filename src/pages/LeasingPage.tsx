import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Footer } from "@/components/sections/Footer";
import { mediaAssets, retailEcosystem } from "@/data/content";
import { Link } from "react-router-dom";

const leasingZones = [
  {
    name: "Fashion Avenue",
    description: "Premium luxury boulevard featuring the world's most coveted fashion houses",
    priceRange: "Premium",
    sqftAvailable: "15,000+",
    anchor: "Louis Vuitton, Chanel, Dior",
  },
  {
    name: "Grand Avenue",
    description: "High-traffic main retail corridor with maximum visibility",
    priceRange: "Standard",
    sqftAvailable: "45,000+",
    anchor: "Apple, Zara, H&M",
  },
  {
    name: "The Souk",
    description: "Authentic Arabian marketplace experience for unique retail concepts",
    priceRange: "Standard",
    sqftAvailable: "20,000+",
    anchor: "Local Artisans, Boutiques",
  },
  {
    name: "Waterfront Promenade",
    description: "Al fresco dining and lifestyle retail with fountain views",
    priceRange: "Premium",
    sqftAvailable: "8,000+",
    anchor: "F&B, Lifestyle",
  },
];

const benefits = [
  { metric: "100M+", label: "Annual Footfall", description: "Guaranteed exposure to millions" },
  { metric: "65%", label: "Tourist Visitors", description: "High-spending international clientele" },
  { metric: "98%", label: "Occupancy Rate", description: "Proven demand and stability" },
  { metric: "#1", label: "Global Mall", description: "Most visited destination worldwide" },
];

export function LeasingPage() {
  const { ref: zonesRef, inView: zonesInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: benefitsRef, inView: benefitsInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <VideoBackground
          src={mediaAssets.videos.mallTour}
          overlayOpacity={0.65}
        />
        <div className="relative z-10 text-center px-6">
          <Link to="/" className="inline-block mb-8">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs uppercase tracking-[0.3em] text-accent-gold/60 hover:text-accent-gold transition-colors"
            >
              ← Back to Experience
            </motion.span>
          </Link>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[1px] bg-accent-gold mx-auto mb-8"
          />
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight"
          >
            Retail<br />
            <span className="text-gradient-gold">Leasing</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto"
          >
            Premium retail spaces in the world's most-visited shopping destination
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section ref={benefitsRef} className="py-24 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 30 }}
              animate={benefitsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">{b.metric}</div>
              <div className="text-sm uppercase tracking-wider text-white mt-2">{b.label}</div>
              <div className="text-xs text-text-muted mt-1">{b.description}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Zones */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            headline="Available Zones"
            subheadline="Curated retail districts designed for success"
          />

          <div ref={zonesRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leasingZones.map((zone, i) => (
              <motion.div
                key={zone.name}
                initial={{ opacity: 0, y: 40 }}
                animate={zonesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <GlassCard gold className="h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-display text-2xl font-bold text-white">{zone.name}</h3>
                    <span className={`text-xs uppercase tracking-wider px-3 py-1 rounded-full ${
                      zone.priceRange === "Premium" 
                        ? "bg-accent-gold/20 text-accent-gold border border-accent-gold/30"
                        : "bg-white/10 text-white/70 border border-white/10"
                    }`}>
                      {zone.priceRange}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">{zone.description}</p>
                  <div className="flex gap-6 mb-4">
                    <div>
                      <div className="text-lg font-display font-bold text-accent-gold">{zone.sqftAvailable}</div>
                      <div className="text-xs text-text-muted uppercase tracking-wider">Sq Ft Available</div>
                    </div>
                  </div>
                  <div className="text-xs text-text-muted">
                    <span className="text-white/50">Anchors:</span> {zone.anchor}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section className="py-12 border-y border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...retailEcosystem.flagshipBrands, ...retailEcosystem.flagshipBrands].map((brand, i) => (
            <span key={i} className="text-xl font-display text-white/15 px-6">
              {brand} ✦
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Secure Your <span className="text-gradient-gold">Space</span>
          </h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
            Join 1,200+ world-class brands in the ultimate retail destination
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton>
              Request Availability
            </MagneticButton>
            <MagneticButton variant="outline">
              Download Brochure
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
