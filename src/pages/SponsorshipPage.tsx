import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Footer } from "@/components/sections/Footer";
import { mediaAssets } from "@/data/content";
import { Link } from "react-router-dom";

const sponsorshipTiers = [
  {
    tier: "Platinum Partner",
    price: "Custom",
    description: "Ultimate brand integration across the entire destination",
    features: [
      "Exclusive naming rights opportunities",
      "Premium digital signage network access",
      "VIP event hosting privileges",
      "Priority activation placement",
      "Custom brand installations",
      "Executive partnership benefits",
      "Dedicated account management",
      "Real-time analytics dashboard",
    ],
    recommended: true,
  },
  {
    tier: "Gold Partner",
    price: "From $500K",
    description: "Category-leading visibility and engagement",
    features: [
      "Category exclusivity",
      "Digital display network",
      "Event sponsorship rights",
      "Brand integration opportunities",
      "Analytics dashboard access",
      "Quarterly strategy sessions",
    ],
    recommended: false,
  },
  {
    tier: "Silver Partner",
    price: "From $150K",
    description: "Strategic presence and campaign support",
    features: [
      "Shared visibility placements",
      "Seasonal campaign integration",
      "Social media amplification",
      "Co-branded event access",
      "Monthly performance reports",
    ],
    recommended: false,
  },
];

const activationTypes = [
  { name: "Pop-Up Experiences", icon: "🎪", description: "Immersive brand installations" },
  { name: "Digital Takeovers", icon: "📺", description: "Network-wide screen campaigns" },
  { name: "Event Sponsorship", icon: "🎵", description: "Concert & cultural events" },
  { name: "Experiential Zones", icon: "✨", description: "Interactive brand spaces" },
  { name: "Product Launches", icon: "🚀", description: "World-first reveals" },
  { name: "Seasonal Campaigns", icon: "🎄", description: "Holiday & festival activations" },
];

export function SponsorshipPage() {
  const { ref: tiersRef, inView: tiersInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: typesRef, inView: typesInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <VideoBackground
          src={mediaAssets.videos.skyline}
          overlayOpacity={0.6}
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
            Brand<br />
            <span className="text-gradient-gold">Partnerships</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto"
          >
            Align your brand with 100M+ annual visitors and global prestige
          </motion.p>
        </div>
      </section>

      {/* Activation Types */}
      <section ref={typesRef} className="py-24 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/70">Activation Formats</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {activationTypes.map((type, i) => (
              <motion.div
                key={type.name}
                initial={{ opacity: 0, y: 20 }}
                animate={typesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center p-4"
              >
                <div className="text-3xl mb-3">{type.icon}</div>
                <div className="text-sm font-display font-semibold text-white">{type.name}</div>
                <div className="text-xs text-text-muted mt-1">{type.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            headline="Partnership Tiers"
            subheadline="Flexible packages designed for maximum brand impact"
          />

          <div ref={tiersRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {sponsorshipTiers.map((tier, i) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 50 }}
                animate={tiersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className={tier.recommended ? "lg:-mt-4 lg:mb-4" : ""}
              >
                <GlassCard
                  gold={tier.recommended}
                  className={`h-full flex flex-col ${tier.recommended ? "ring-1 ring-accent-gold/40 shadow-2xl shadow-accent-gold/10" : ""}`}
                >
                  {tier.recommended && (
                    <div className="text-xs uppercase tracking-[0.3em] text-accent-gold mb-4 flex items-center gap-2">
                      <span>★</span> Recommended
                    </div>
                  )}
                  <div className="text-2xl font-display font-bold text-white mb-1">
                    {tier.tier}
                  </div>
                  <div className="text-xl text-accent-gold font-display font-semibold mb-3">
                    {tier.price}
                  </div>
                  <p className="text-sm text-text-secondary mb-6">{tier.description}</p>
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-gold/60 mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <MagneticButton
                      variant={tier.recommended ? "primary" : "outline"}
                      className="w-full text-center"
                    >
                      Learn More
                    </MagneticButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Let's Create <span className="text-gradient-gold">Together</span>
          </h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
            Our partnerships team will craft a custom proposal aligned with your brand objectives
          </p>
          <MagneticButton>
            Schedule Partnership Call
          </MagneticButton>
        </div>
      </section>

      <Footer />
    </div>
  );
}
