"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShow(scrollY > 500);
      setProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-24 md:bottom-[6.5rem] right-4 md:right-8 z-40 w-12 h-12 flex items-center justify-center group"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          {/* Progress ring */}
          <svg className="absolute inset-0 w-full h-full progress-ring" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={radius} fill="none" stroke="rgba(203,169,139,0.15)" strokeWidth="2" />
            <circle cx="24" cy="24" r={radius} fill="none" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={dashOffset} />
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A77A5A" />
                <stop offset="100%" stopColor="#CBA98B" />
              </linearGradient>
            </defs>
          </svg>
          {/* Button bg */}
          <div className="absolute inset-1 rounded-full bg-[#121212] border border-gold/20 group-hover:border-gold/40 group-hover:bg-gold/5 transition-all" />
          <ArrowUp size={16} className="relative z-10 text-gold/70 group-hover:text-gold transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
