"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    // Scrolled state for background change
    setScrolled(currentScrollY > 50);

    // Hide/show on scroll direction
    if (currentScrollY > 300) {
      if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 10) {
        setHidden(true);
      } else if (lastScrollY - currentScrollY > 10) {
        setHidden(false);
      }
    } else {
      setHidden(false);
    }

    // Track active section
    const sections = ["home", "services", "portfolio", "pricing", "testimonials", "about"];
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileOpen) {
      const close = () => setMobileOpen(false);
      window.addEventListener("scroll", close, { passive: true });
      return () => window.removeEventListener("scroll", close);
    }
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-[#050505]/70 backdrop-blur-xl border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent pt-6 pb-4"
        }`}
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 relative z-10 group">
            <div className={`relative rounded-full overflow-hidden transition-all duration-500 ${scrolled ? 'w-10 h-10 md:w-12 md:h-12 border border-gold/20' : 'w-14 h-14 md:w-16 md:h-16 border border-gold/40 shadow-lg shadow-gold/20'}`}>
              <Image
                src="/logo.png"
                alt="REELMATIC"
                fill
                className="object-contain"
                priority
              />
            </div>
            {!scrolled && (
              <span className="hidden lg:block text-white font-display tracking-widest text-lg font-bold">
                REELMATIC
              </span>
            )}
          </Link>

          {/* Center Navigation - Desktop */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase transition-all duration-500 group"
                >
                  <span
                    className={`relative z-10 transition-colors duration-500 ${
                      isActive ? "text-gold font-semibold" : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>

                  {/* Active indicator (dot instead of line for a cleaner look) */}
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full shadow-[0_0_8px_rgba(203,169,139,0.8)]"
                      layoutId="navActiveDot"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Contact CTA - Desktop */}
            <a
              href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:flex items-center justify-center px-7 py-3 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full transition-all duration-500 ${
                scrolled
                  ? "bg-transparent border border-gold/30 text-gold hover:bg-gold hover:text-black"
                  : "bg-gold text-black hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5"
              }`}
            >
              Start Project
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-gold/30 hover:bg-gold/10 transition-all duration-300"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 right-0 bg-[#050505]/98 backdrop-blur-3xl border-b border-gold/10 shadow-2xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="px-6 py-8 space-y-2">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center px-4 py-4 rounded-xl text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                          isActive
                            ? "text-gold bg-gold/10 font-bold"
                            : "text-white/60 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {isActive && <div className="w-1.5 h-1.5 rounded-full bg-gold mr-3 shadow-[0_0_8px_rgba(203,169,139,0.8)]" />}
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                  className="pt-6 mt-4 border-t border-white/5"
                >
                  <a
                    href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full px-6 py-4 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full bg-gold text-black shadow-lg shadow-gold/20"
                  >
                    Start Project
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
