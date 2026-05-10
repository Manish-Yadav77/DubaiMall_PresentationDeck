import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Leasing", path: "/leasing" },
  { label: "Sponsorship", path: "/sponsorship" },
  { label: "Events", path: "/events" },
  { label: "Venues", path: "/venues" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 md:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Link to="/" onClick={scrollToTop} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-accent-gold/60 flex items-center justify-center group-hover:border-accent-gold transition-colors">
              <span className="text-accent-gold font-display text-sm font-bold">DM</span>
            </div>
            <div>
              <div className="text-white font-display text-lg font-semibold tracking-tight group-hover:text-accent-gold transition-colors">Dubai Mall</div>
              <div className="text-xs text-text-muted tracking-[0.15em] uppercase">A Global Destination</div>
            </div>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {footerLinks.map((item) => (
              <motion.div key={item.path} whileHover={{ y: -2 }}>
                <Link
                  to={item.path}
                  className="text-sm text-text-secondary hover:text-accent-gold transition-colors tracking-wider uppercase"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-xs text-text-muted text-center md:text-right">
            <div>© 2025 Dubai Mall. All rights reserved.</div>
            <div className="mt-1 text-text-muted/50">Interactive Experience by Creative Studio</div>
          </div>
        </div>

        {/* Back to top */}
        <div className="mt-12 flex justify-center">
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="flex flex-col items-center gap-2 text-text-muted hover:text-accent-gold transition-colors cursor-pointer group"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-6 bg-linear-to-t from-current to-transparent"
            />
            <span className="text-xs uppercase tracking-[0.2em]">Back to Top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
