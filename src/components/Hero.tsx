"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight, TrendingUp, Users, Eye, Rocket, SmilePlus } from "lucide-react";

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2.5,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = (currentTime - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic for smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(end * eased));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl md:text-5xl font-bold gold-text tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050505] z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />
        {/* Animated gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(167,122,90,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(203,169,139,0.1) 0%, transparent 50%)",
          }}
        />
        {/* Film grain */}
        <div className="absolute inset-0 opacity-[0.03] z-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating cinematic elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 border border-gold/10 rounded-full hidden md:block"
        animate={{ y: [0, -30, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-40 right-20 w-32 h-32 border border-gold/5 rounded-full hidden md:block"
        animate={{ y: [0, 20, 0], rotate: [360, 180, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-2 h-2 bg-gold/20 rounded-full"
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 md:px-8 text-center pt-24 md:pt-20">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/20 bg-gold/5 mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-gold/80">
            Premium Reel & Video Agency
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[1.1] mb-4 md:mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <span className="text-white">Grow Your Business</span>
          <br />
          <span className="text-white">With </span>
          <span className="gold-text text-shadow-gold">Viral Reels</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-sm sm:text-base md:text-lg lg:text-xl text-[#B8B8B8] max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Professional Reel Creation, Social Media Growth & Content Strategy For
          Businesses.
        </motion.p>

        {/* Premium tagline */}
        <motion.p
          className="text-[10px] md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase text-gold/60 mb-8 md:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          We Don&apos;t Just Create Reels. We Create Attention.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-12 md:mb-16 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <a
            href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group w-full sm:w-auto"
          >
            Book Free Consultation
            <ArrowRight
              size={16}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a href="#portfolio" className="btn-secondary group w-full sm:w-auto">
            <Play size={16} className="mr-2" />
            Watch Portfolio
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-20" />

      {/* Cinematic corner brackets */}
      <div className="absolute top-24 left-6 md:left-12 w-8 h-8 border-l border-t border-gold/15 z-20" />
      <div className="absolute top-24 right-6 md:right-12 w-8 h-8 border-r border-t border-gold/15 z-20" />
      <div className="absolute bottom-24 left-6 md:left-12 w-8 h-8 border-l border-b border-gold/15 z-20" />
      <div className="absolute bottom-24 right-6 md:right-12 w-8 h-8 border-r border-b border-gold/15 z-20" />
    </section>
  );
}

// Export counter component for use in separate section
export { AnimatedCounter };
