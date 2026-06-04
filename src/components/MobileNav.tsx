"use client";

import { motion } from "framer-motion";
import { Home, Film, DollarSign, MessageCircle, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: Film, label: "Portfolio", href: "#portfolio" },
  { icon: DollarSign, label: "Pricing", href: "#pricing" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project.", external: true },
  { icon: Phone, label: "Call", href: "tel:+918469221970", external: true },
];

export default function MobileNav() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "portfolio", "pricing"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 300) { setActiveSection(id); break; }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-[#050505]/90 backdrop-blur-2xl border-t border-gold/10 safe-bottom">
        <div className="flex items-center justify-around py-2 px-1 max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = !item.external && activeSection === item.href.replace("#", "");
            const isWhatsApp = item.label === "WhatsApp";
            const isCall = item.label === "Call";

            return (
              <a key={item.label} href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="relative flex flex-col items-center gap-0.5 py-2 px-3 min-w-[56px] rounded-xl transition-all duration-300">
                {isActive && (
                  <motion.div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-gradient-to-r from-bronze to-gold"
                    layoutId="mobileActiveTab" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                )}
                <motion.div className={`relative ${isActive ? "text-gold" : isWhatsApp ? "text-green-400" : isCall ? "text-blue-400" : "text-white/50"}`} whileTap={{ scale: 0.85 }}>
                  <item.icon size={20} className={`transition-all duration-300 ${isActive ? "drop-shadow-[0_0_8px_rgba(203,169,139,0.5)]" : ""}`} />
                </motion.div>
                <span className={`text-[10px] tracking-wide transition-all duration-300 ${isActive ? "text-gold font-medium" : isWhatsApp ? "text-green-400/70" : isCall ? "text-blue-400/70" : "text-white/40"}`}>
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
