import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { eventsSponsorship, mediaAssets } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function EventsSection() {
  const { ref: eventTypesRef, inView: eventTypesInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: tiersRef, inView: tiersInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="events" className="relative py-32 md:py-48 overflow-hidden">
      {/* Concert video background */}
      <div className="absolute inset-0 opacity-20">
        <VideoBackground src={mediaAssets.videos.concert} overlayOpacity={0.8} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          headline={eventsSponsorship.headline}
          subheadline={eventsSponsorship.subheadline}
        />

        {/* Event Types */}
        <div ref={eventTypesRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {eventsSponsorship.eventTypes.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 50 }}
              animate={eventTypesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-6">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
                <div className="absolute bottom-4 left-4 text-3xl">{event.icon}</div>
              </div>
              <h3 className="text-xl md:text-2xl font-display font-semibold text-white mb-3 group-hover:text-accent-gold transition-colors">
                {event.title}
              </h3>
              <p className="text-sm text-text-secondary font-light leading-relaxed">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Sponsorship Tiers */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={tiersInView ? { opacity: 1 } : { opacity: 0 }}
            className="text-center mb-16"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/70">Partnership Tiers</span>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mt-4">
              Invest in Visibility
            </h3>
          </motion.div>

          <div ref={tiersRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {eventsSponsorship.sponsorshipTiers.map((tier, i) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 40 }}
                animate={tiersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
              >
                <GlassCard
                  gold={tier.tier === "Platinum"}
                  className={`h-full flex flex-col ${tier.tier === "Platinum" ? "ring-1 ring-accent-gold/30" : ""}`}
                >
                  {tier.tier === "Platinum" && (
                    <div className="text-xs uppercase tracking-[0.3em] text-accent-gold mb-4">
                      ★ Most Popular
                    </div>
                  )}
                  <div className="text-2xl font-display font-bold text-white mb-1">
                    {tier.tier}
                  </div>
                  <div className="text-lg text-accent-gold font-display font-semibold mb-6">
                    {tier.price}
                  </div>
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-text-secondary font-light">
                        <span className="w-1 h-1 rounded-full bg-accent-gold/60 mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <MagneticButton
                      variant={tier.tier === "Platinum" ? "primary" : "outline"}
                      className="w-full text-center text-xs"
                    >
                      Get Started
                    </MagneticButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
