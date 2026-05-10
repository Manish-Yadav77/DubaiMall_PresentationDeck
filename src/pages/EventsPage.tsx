import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Footer } from "@/components/sections/Footer";
import { mediaAssets } from "@/data/content";
import { Link } from "react-router-dom";

const eventSpaces = [
  {
    name: "Grand Atrium",
    capacity: "5,000+",
    sqft: "50,000",
    features: ["LED Walls", "Concert Sound", "VIP Areas", "Green Rooms"],
    image: "https://images.pexels.com/photos/29708240/pexels-photo-29708240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Fashion Avenue Stage",
    capacity: "2,000+",
    sqft: "25,000",
    features: ["Runway Ready", "Premium Lighting", "Backstage", "Press Area"],
    image: "https://images.pexels.com/photos/17315442/pexels-photo-17315442.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Waterfront Plaza",
    capacity: "10,000+",
    sqft: "100,000",
    features: ["Outdoor Stage", "Fountain Views", "Burj Khalifa Backdrop", "Full Production"],
    image: "https://images.pexels.com/photos/17513729/pexels-photo-17513729.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

const pastEvents = [
  "Dubai Shopping Festival Opening",
  "Fashion Forward Dubai",
  "Apple Product Launch",
  "Louis Vuitton Cruise Show",
  "New Year's Eve Gala",
  "Ramadan Nights",
  "International Food Festival",
  "Art Dubai Exhibition",
];

export function EventsPage() {
  const { ref: spacesRef, inView: spacesInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <VideoBackground
          src={mediaAssets.videos.concert}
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
            Events &<br />
            <span className="text-gradient-gold">Activations</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto"
          >
            Transform the world's most visited destination into your brand's stage
          </motion.p>
        </div>
      </section>

      {/* Event Spaces */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            headline="World-Class Venues"
            subheadline="From intimate product launches to stadium-scale spectacles"
          />

          <div ref={spacesRef} className="space-y-16">
            {eventSpaces.map((space, i) => (
              <motion.div
                key={space.name}
                initial={{ opacity: 0, y: 60 }}
                animate={spacesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center`}
              >
                <div className="w-full md:w-3/5 relative group overflow-hidden rounded-xl">
                  <img
                    src={space.image}
                    alt={space.name}
                    className="w-full aspect-[16/10] object-cover transition-transform duration-[2s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent" />
                </div>
                <div className="w-full md:w-2/5">
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                    {space.name}
                  </h3>
                  <div className="flex gap-8 mb-6">
                    <div>
                      <div className="text-2xl font-display font-bold text-accent-gold">{space.capacity}</div>
                      <div className="text-xs uppercase tracking-wider text-text-muted">Capacity</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-accent-gold">{space.sqft}</div>
                      <div className="text-xs uppercase tracking-wider text-text-muted">Sq Ft</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {space.features.map((f) => (
                      <span key={f} className="px-3 py-1 text-xs uppercase tracking-wider bg-white/5 border border-white/10 rounded-full text-text-secondary">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Marquee */}
      <section className="py-16 border-y border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...pastEvents, ...pastEvents].map((event, i) => (
            <span key={i} className="text-2xl md:text-3xl font-display text-white/20 px-8">
              {event} ✦
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Create Something <span className="text-gradient-gold">Extraordinary?</span>
          </h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
            Our events team will work with you to create unforgettable experiences
          </p>
          <MagneticButton>
            Request Event Package
          </MagneticButton>
        </div>
      </section>

      <Footer />
    </div>
  );
}
