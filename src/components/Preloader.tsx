"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    // Simulate a perfect cinematic loading time (2.5 seconds)
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "";
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050505]"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }} // Classic cinematic swipe up reveal
          transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }}
        >
          {/* Animated Typographic Logo */}
          <div className="overflow-hidden mb-6">
            <motion.h1 
              className="text-3xl md:text-5xl font-display font-light tracking-[0.4em] uppercase text-white/90"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            >
              REEL<span className="font-bold text-gold">MATIC</span>
            </motion.h1>
          </div>
          
          {/* Elegant Loading Bar */}
          <motion.div 
            className="w-32 md:w-48 h-[2px] bg-white/10 relative overflow-hidden rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div 
              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-bronze to-gold w-full"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.8 }}
            />
          </motion.div>

          <motion.p
            className="mt-6 text-[9px] uppercase tracking-[0.4em] text-white/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Crafting Excellence
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
