"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Raj Patel",
    business: "Business Owner",
    review: "Very professional work. Our business reach increased significantly after working with Reelmatic.",
    rating: 5,
    avatar: "RP",
  },
  {
    name: "Vishal Shah",
    business: "Creative Director",
    review: "Best reel creators in our area. Excellent editing and fast delivery.",
    rating: 5,
    avatar: "VS",
  },
  {
    name: "Hotel Owner",
    business: "Hospitality Industry",
    review: "Our hotel branding improved a lot after their content strategy.",
    rating: 5,
    avatar: "HO",
  },
  {
    name: "Business Owner",
    business: "Retail Business",
    review: "The reels generated more engagement than expected.",
    rating: 5,
    avatar: "BO",
  },
  {
    name: "Local Entrepreneur",
    business: "Small Business",
    review: "Affordable and premium quality work.",
    rating: 5,
    avatar: "LE",
  },
];

// Double the array for seamless infinite loop
const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];

export default function Testimonials() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="testimonials" className="py-24 relative bg-[#050505] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, rgba(203,169,139,0.3) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 mb-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" />
            <Star className="text-gold w-5 h-5" fill="currentColor" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              Client Love
            </span>
            <Star className="text-gold w-5 h-5" fill="currentColor" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            What Our <span className="gold-text">Clients</span> Say
          </h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">
            Real stories from real businesses. See how REELMATIC has helped
            brands grow their presence.
          </p>
        </motion.div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative w-full overflow-hidden flex flex-col gap-6 mask-edges">
        {/* Row 1: Left to Right */}
        <motion.div 
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {infiniteTestimonials.map((testimonial, i) => (
            <div key={`r1-${i}`} className="w-[280px] md:w-[380px] glass-card rounded-2xl p-6 flex-shrink-0 border border-gold/10 hover:border-gold/30 hover:bg-white/5 transition-all duration-500 group cursor-pointer">
              <Quote className="w-6 h-6 text-gold/20 mb-3 group-hover:text-gold/40 transition-colors" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 text-gold" fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-6 italic">"{testimonial.review}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bronze to-gold flex items-center justify-center text-black font-bold text-sm shadow-lg shadow-gold/20">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-xs md:text-sm">{testimonial.name}</h4>
                  <p className="text-gold/70 text-[10px] uppercase tracking-wider">{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2: Right to Left */}
        <motion.div 
          className="flex gap-6 w-max ml-[-200px]"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ ease: "linear", duration: 45, repeat: Infinity }}
        >
          {infiniteTestimonials.map((testimonial, i) => (
            <div key={`r2-${i}`} className="w-[280px] md:w-[380px] glass-card rounded-2xl p-6 flex-shrink-0 border border-gold/10 hover:border-gold/30 hover:bg-white/5 transition-all duration-500 group cursor-pointer">
              <Quote className="w-6 h-6 text-gold/20 mb-3 group-hover:text-gold/40 transition-colors" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 text-gold" fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-6 italic">"{testimonial.review}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bronze to-gold flex items-center justify-center text-black font-bold text-sm shadow-lg shadow-gold/20">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-xs md:text-sm">{testimonial.name}</h4>
                  <p className="text-gold/70 text-[10px] uppercase tracking-wider">{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
}
