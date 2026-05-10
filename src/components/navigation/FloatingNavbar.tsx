import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { navigationItems } from "@/data/content";

const subPages = [
  { label: "Events", path: "/events" },
  { label: "Leasing", path: "/leasing" },
  { label: "Sponsorship", path: "/sponsorship" },
  { label: "Venues", path: "/venues" },
];

export function FloatingNavbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setVisible(true);
      return;
    }

    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);

      // Detect active section
      const sections = navigationItems.map(item => item.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top brand bar - always visible */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: isHome ? 2 : 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between"
      >
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-full border border-accent-gold/60 flex items-center justify-center group-hover:border-accent-gold transition-colors">
            <span className="text-accent-gold font-display text-xs font-bold">DM</span>
          </div>
          <span className="text-white/80 text-sm font-light tracking-[0.3em] uppercase hidden md:block group-hover:text-white transition-colors">
            Dubai Mall
          </span>
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 cursor-pointer group z-50"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[1px] bg-white/70 group-hover:bg-accent-gold transition-colors"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-4 h-[1px] bg-white/70 group-hover:bg-accent-gold transition-colors ml-auto"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[1px] bg-white/70 group-hover:bg-accent-gold transition-colors"
          />
        </button>
      </motion.header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-bg-primary/98 backdrop-blur-xl flex items-center justify-center"
          >
            <div className="flex flex-col md:flex-row gap-16 md:gap-32">
              {/* Main sections (Home only) */}
              {isHome && (
                <nav className="flex flex-col items-center md:items-start gap-1">
                  <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/50 mb-4">Sections</span>
                  {navigationItems.map((item, i) => (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      onClick={() => scrollTo(item.id)}
                      className={`text-2xl md:text-4xl font-display tracking-tight py-1 transition-colors cursor-pointer ${
                        activeSection === item.id ? "text-accent-gold" : "text-white/50 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </nav>
              )}

              {/* Sub-pages */}
              <nav className="flex flex-col items-center md:items-start gap-1">
                <span className="text-xs uppercase tracking-[0.3em] text-accent-gold/50 mb-4">Explore</span>
                {!isHome && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Link
                      to="/"
                      onClick={() => setMenuOpen(false)}
                      className="text-2xl md:text-4xl font-display tracking-tight py-1 text-accent-gold hover:text-accent-gold-light transition-colors block"
                    >
                      ← Home
                    </Link>
                  </motion.div>
                )}
                {subPages.map((page, i) => (
                  <motion.div
                    key={page.path}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: (isHome ? 0.4 : 0.1) + i * 0.05 }}
                  >
                    <Link
                      to={page.path}
                      onClick={() => setMenuOpen(false)}
                      className={`text-2xl md:text-4xl font-display tracking-tight py-1 transition-colors block ${
                        location.pathname === page.path ? "text-accent-gold" : "text-white/50 hover:text-white"
                      }`}
                    >
                      {page.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Contact info at bottom */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute bottom-8 left-0 right-0 text-center"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-text-muted">
                leasing@dubaimall.com • +971 4 XXX XXXX
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating dot navigation (desktop) - only on home page */}
      <AnimatePresence>
        {visible && !menuOpen && isHome && (
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.5 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3"
          >
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="group flex items-center gap-3 cursor-pointer"
                title={item.label}
              >
                <span className={`text-xs uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  activeSection === item.id ? "text-accent-gold" : "text-white/60"
                }`}>
                  {item.label}
                </span>
                <span className={`block rounded-full transition-all duration-300 ${
                  activeSection === item.id
                    ? "w-3 h-3 bg-accent-gold"
                    : "w-2 h-2 bg-white/20 group-hover:bg-white/50"
                }`} />
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Progress bar - only on home page */}
      <AnimatePresence>
        {visible && isHome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-accent-gold to-accent-gold-light"
              style={{ width: `${(navigationItems.findIndex(i => i.id === activeSection) + 1) / navigationItems.length * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
