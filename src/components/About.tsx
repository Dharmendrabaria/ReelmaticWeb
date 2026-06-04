"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Target,
  Eye,
  Lightbulb,
  Award,
  Clock,
  Shield,
  Sparkles,
  Camera,
  Film,
  Palette,
  Send,
} from "lucide-react";

const timeline = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Consultation",
    description:
      "We understand your brand, audience, and goals to create a tailored content strategy that drives real results.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Strategy Planning",
    description:
      "Our team brainstorms unique concepts, hooks, and visual treatments for maximum impact and engagement.",
  },
  {
    icon: Camera,
    step: "03",
    title: "Content Shoot",
    description:
      "Cinematic filming with professional equipment, lighting, and creative direction for stunning results.",
  },
  {
    icon: Film,
    step: "04",
    title: "Editing & Optimization",
    description:
      "Color grading, motion graphics, sound design, and trendy transitions that captivate your audience.",
  },
  {
    icon: Send,
    step: "05",
    title: "Delivery & Growth",
    description:
      "Optimized content delivery with captions, hashtags, and posting strategy for maximum reach and growth.",
  },
];

const whyUs = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Cinematic-grade production that stands out in every scroll.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick delivery without compromising on quality or creativity.",
  },
  {
    icon: Shield,
    title: "100% Satisfaction",
    description: "We don't stop until you're completely amazed by the results.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "Every reel is optimized for engagement, reach, and conversions.",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="relative flex items-start mb-8 md:mb-12 last:mb-0"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
    >
      {/* Desktop Layout */}
      <div className="hidden md:grid grid-cols-[1fr_60px_1fr] w-full items-start">
        {/* Left content */}
        <div className={`${isLeft ? "pr-8" : ""}`}>
          {isLeft && (
            <motion.div
              className="glass-card rounded-xl p-6 ml-auto max-w-md text-right group hover:border-gold/30 transition-all duration-500"
              whileHover={{ x: -4 }}
            >
              <div className="flex items-center justify-end gap-3 mb-3">
                <h4 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
                <span className="text-gold text-sm font-mono font-bold opacity-60">{item.step}</span>
              </div>
              <p className="text-[#B8B8B8] text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          )}
        </div>

        {/* Center dot */}
        <div className="flex justify-center">
          <motion.div
            className="timeline-dot flex-shrink-0 mt-6"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.12 + 0.2, type: "spring" }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <item.icon className="w-2.5 h-2.5 text-[#050505]" strokeWidth={3} />
            </div>
          </motion.div>
        </div>

        {/* Right content */}
        <div className={`${!isLeft ? "pl-8" : ""}`}>
          {!isLeft && (
            <motion.div
              className="glass-card rounded-xl p-6 max-w-md group hover:border-gold/30 transition-all duration-500"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-gold text-sm font-mono font-bold opacity-60">{item.step}</span>
                <h4 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
              </div>
              <p className="text-[#B8B8B8] text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex items-start gap-4 w-full">
        {/* Dot */}
        <div className="flex-shrink-0 relative">
          <motion.div
            className="timeline-dot mt-1"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2, type: "spring" }}
          />
        </div>

        {/* Content */}
        <motion.div
          className="glass-card rounded-xl p-5 flex-1 group hover:border-gold/30 transition-all duration-500"
          whileHover={{ x: 4 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gold text-xs font-mono font-bold opacity-60">{item.step}</span>
            <item.icon className="w-4 h-4 text-gold/60" />
          </div>
          <h4 className="text-base font-bold text-white mb-2 group-hover:text-gold transition-colors">
            {item.title}
          </h4>
          <p className="text-[#B8B8B8] text-sm leading-relaxed">{item.description}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnimatedTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative">
      {/* Center line - Desktop */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/5 transform -translate-x-1/2">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-gold via-bronze to-gold/30"
          style={{ height: lineHeight }}
        />
      </div>

      {/* Left line - Mobile */}
      <div className="md:hidden absolute left-[7px] top-0 bottom-0 w-[2px] bg-white/5">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-gold via-bronze to-gold/30"
          style={{ height: lineHeight }}
        />
      </div>

      {/* Timeline items */}
      {timeline.map((step, i) => (
        <TimelineItem key={step.title} item={step} index={i} />
      ))}
    </div>
  );
}

export default function About() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="about" className="section-padding relative">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" />
            <Sparkles className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              About Us
            </span>
            <Sparkles className="text-gold w-5 h-5" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            About <span className="gold-text">REELMATIC</span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-[#B8B8B8] text-sm md:text-base leading-relaxed">
              REELMATIC is a premium video marketing agency that specializes in
              creating scroll-stopping content for businesses. We combine
              cinematic storytelling with data-driven strategies to deliver
              content that doesn&apos;t just look good — it converts.
            </p>
          </div>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-16 md:mb-20">
          <motion.div
            className="glass-card rounded-xl p-6 md:p-8 relative overflow-hidden group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <Target className="w-8 h-8 text-gold mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-[#B8B8B8] text-sm leading-relaxed">
              To empower every business with world-class video content that
              drives real growth. We believe every brand has a story worth
              telling — and we&apos;re here to tell it in the most captivating
              way possible.
            </p>
          </motion.div>

          <motion.div
            className="glass-card rounded-xl p-6 md:p-8 relative overflow-hidden group"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <Eye className="w-8 h-8 text-gold mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-[#B8B8B8] text-sm leading-relaxed">
              To become India&apos;s most trusted and creative video marketing
              agency. We envision a world where every business, regardless of
              size, has access to premium-quality content that makes them shine.
            </p>
          </motion.div>
        </div>

        {/* Creative Process Timeline */}
        <div className="mb-16 md:mb-20">
          <motion.h3
            className="text-2xl md:text-3xl font-display font-bold text-center mb-10 md:mb-14"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Creative <span className="gold-text">Process</span>
          </motion.h3>

          <AnimatedTimeline />
        </div>

        {/* Why Choose Us */}
        <motion.h3
          className="text-2xl md:text-3xl font-display font-bold text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose <span className="gold-text">REELMATIC</span>?
        </motion.h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-xl p-5 md:p-6 text-center group hover:border-gold/30 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:bg-gold/20 transition-all">
                <item.icon className="w-5 h-5 md:w-6 md:h-6 text-gold" />
              </div>
              <h4 className="text-sm md:text-lg font-bold text-white mb-1 md:mb-2">{item.title}</h4>
              <p className="text-[#B8B8B8] text-xs md:text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
