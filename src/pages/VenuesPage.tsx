import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Footer } from "@/components/sections/Footer";
import { mediaAssets, entertainment } from "@/data/content";
import { Link } from "react-router-dom";

const venues = [
  {
    name: "Dubai Aquarium & Underwater Zoo",
    type: "Attraction",
    capacity: "Unlimited",
    description: "One of the world's largest suspended aquariums with 33,000+ marine animals",
    features: ["Glass Bottom Boat", "Cage Snorkeling", "Behind the Scenes", "VIP Experiences"],
    image: "https://images.pexels.com/videos/36924752/pexels-photo-36924752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  },
  {
    name: "Dubai Ice Rink",
    type: "Entertainment",
    capacity: "500 Sessions",
    description: "Olympic-sized ice rink hosting international events and public sessions",
    features: ["Figure Skating", "Hockey Events", "Private Hire", "Training Programs"],
    image: "https://images.pexels.com/photos/17315442/pexels-photo-17315442.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "KidZania",
    type: "Family",
    capacity: "7,000 Daily",
    description: "Interactive children's city where kids experience real-world professions",
    features: ["80+ Activities", "Role-Play", "Birthday Parties", "School Trips"],
    image: "https://images.pexels.com/photos/29708240/pexels-photo-29708240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "VR Park",
    type: "Entertainment",
    capacity: "2,000 Daily",
    description: "State-of-the-art virtual reality theme park with immersive experiences",
    features: ["18+ VR Rides", "Racing Sims", "Group Experiences", "Corporate Events"],
    image: "https://images.pexels.com/photos/17513729/pexels-photo-17513729.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Reel Cinemas",
    type: "Entertainment",
    capacity: "2,600 Seats",
    description: "Premium multi-screen cinema with IMAX, Dolby Atmos, and luxury seating",
    features: ["26 Screens", "IMAX", "Dolby Atmos", "Dine-In Premium"],
    image: "https://images.pexels.com/photos/33517294/pexels-photo-33517294.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Dubai Fountain Boardwalk",
    type: "Experience",
    capacity: "10,000+",
    description: "The world's largest choreographed fountain system viewing experience",
    features: ["Fountain Views", "Evening Shows", "Dining", "Photography Spots"],
    image: "https://images.pexels.com/videos/34529274/burj-khalifa-dubai-dubai-fountain-dubai-mall-34529274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  },
];

export function VenuesPage() {
  const { ref: venuesRef, inView: venuesInView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Hero */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <VideoBackground
          src={mediaAssets.videos.aquarium}
          overlayOpacity={0.55}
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
            Venue<br />
            <span className="text-gradient-gold">Showcase</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto"
          >
            50+ world-class entertainment attractions that draw millions
          </motion.p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {entertainment.attractions.slice(0, 4).map((attr, i) => (
            <motion.div
              key={attr.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient-gold">{attr.metric}</div>
              <div className="text-xs uppercase tracking-wider text-text-muted mt-1">{attr.metricLabel}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Venues Grid */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            headline="Explore Our Venues"
            subheadline="World-class entertainment destinations under one roof"
          />

          <div ref={venuesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {venues.map((venue, i) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, y: 40 }}
                animate={venuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-4">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
                  <span className="absolute top-4 left-4 text-xs uppercase tracking-wider px-3 py-1 bg-accent-gold/20 text-accent-gold border border-accent-gold/30 rounded-full">
                    {venue.type}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2 group-hover:text-accent-gold transition-colors">
                  {venue.name}
                </h3>
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">{venue.description}</p>
                <div className="flex flex-wrap gap-2">
                  {venue.features.slice(0, 3).map((f) => (
                    <span key={f} className="text-xs text-text-muted bg-white/5 px-2 py-1 rounded">
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Book a <span className="text-gradient-gold">Venue</span>
          </h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
            Host your next event in one of our spectacular entertainment spaces
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton>
              Request Venue Tour
            </MagneticButton>
            <MagneticButton variant="outline">
              View Availability
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
