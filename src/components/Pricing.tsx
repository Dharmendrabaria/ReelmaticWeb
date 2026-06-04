"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Star, Zap, Crown, ArrowRight, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Basic Plan",
    icon: Star,
    price: "6,999",
    period: "/ Month",
    badge: null,
    features: [
      "6 Reels",
      "4 Posts",
      "Basic Editing",
      "iPhone Shoot",
    ],
    popular: false,
    gradient: "from-slate-600/20 to-slate-700/20",
    borderColor: "border-white/10",
    iconColor: "text-slate-400",
  },
  {
    name: "Standard Plan",
    icon: Zap,
    price: "8,999",
    period: "/ Month",
    badge: "MOST POPULAR",
    features: [
      "10 Reels",
      "6 Posts",
      "Trendy Captions",
      "Pro Editing",
    ],
    popular: true,
    gradient: "from-gold/20 to-bronze/20",
    borderColor: "border-gold/40",
    iconColor: "text-gold",
  },
  {
    name: "Premium Plan",
    icon: Crown,
    price: "9,999",
    period: "/ Month",
    badge: "BEST VALUE",
    features: [
      "12 Reels",
      "8 Posts",
      "Creative Ideas",
      "Ad Guidance",
    ],
    popular: false,
    gradient: "from-amber-700/20 to-amber-800/20",
    borderColor: "border-amber-600/20",
    iconColor: "text-amber-500",
  },
];

function PricingCard({
  plan,
  index,
  isActive,
  onHover,
}: {
  plan: (typeof plans)[0];
  index: number;
  isActive: boolean;
  onHover: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  }, []);

  const rotateX = isHovered ? ((mousePos.y - 200) / 200) * -6 : 0;
  const rotateY = isHovered ? ((mousePos.x - 175) / 175) * 6 : 0;

  return (
    <motion.div
      className={`relative group ${isActive ? "md:-mt-4 md:mb-4 z-10" : ""}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => {
        setIsHovered(true);
        onHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      style={{ perspective: "1000px" }}
    >
      {/* Floating glow behind card */}
      {isActive && (
        <motion.div
          className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-bronze/20 via-gold/30 to-bronze/20 blur-xl opacity-60"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}

      {/* Gold border animation for active plan */}
      {isActive && (
        <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "conic-gradient(from 0deg, transparent, #CBA98B, transparent, #A77A5A, transparent)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      <div
        ref={cardRef}
        className={`relative h-full rounded-2xl overflow-hidden pricing-card ${
          isActive
            ? "bg-gradient-to-b from-[#1a1510] to-[#121212] border border-gold/30 active-plan"
            : "glass-card hover:border-gold/20"
        } p-6 md:p-8`}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isActive ? "scale(1.02)" : ""}`,
          transformStyle: "preserve-3d",
          transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {/* Mouse follow glow */}
        {isHovered && (
          <div
            className="absolute w-[250px] h-[250px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(203,169,139,0.12), transparent 70%)",
              left: mousePos.x - 125,
              top: mousePos.y - 125,
              zIndex: 0,
            }}
          />
        )}

        {/* Badge */}
        {plan.badge && (
          <div className="absolute top-0 right-6">
            <div className="bg-gradient-to-r from-bronze to-gold px-4 py-1.5 rounded-b-lg">
              <span className="text-[10px] font-bold tracking-widest text-black uppercase">
                {plan.badge}
              </span>
            </div>
          </div>
        )}

        {/* Icon & Name */}
        <div className="mb-6 relative z-10">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} border ${plan.borderColor} flex items-center justify-center mb-4`}
          >
            <plan.icon className={`w-5 h-5 ${plan.iconColor}`} />
          </div>
          <h3 className="text-xl font-bold text-white">{plan.name}</h3>
        </div>

        {/* Price */}
        <div className="mb-8 relative z-10">
          <div className="flex items-baseline gap-1">
            <span className="text-sm text-gold/60">₹</span>
            <span
              className={`text-4xl md:text-5xl font-bold ${
                isActive ? "gold-text" : "text-white"
              }`}
            >
              {plan.price}
            </span>
            <span className="text-sm text-[#B8B8B8]">{plan.period}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-8 relative z-10">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  isActive
                    ? "bg-gold/20 border border-gold/40"
                    : "bg-white/10 border border-white/20"
                }`}
              >
                <Check
                  className={`w-3 h-3 ${
                    isActive ? "text-gold" : "text-white/70"
                  }`}
                />
              </div>
              <span className="text-sm text-[#B8B8B8]">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
          target="_blank"
          rel="noopener noreferrer"
          className={`relative z-10 w-full flex items-center justify-center gap-2 py-4 rounded-lg text-sm font-semibold tracking-wider uppercase transition-all duration-500 ${
            isActive
              ? "btn-primary"
              : "border border-white/20 text-white/80 hover:border-gold/40 hover:text-gold hover:bg-gold/5"
          }`}
        >
          Get Started
          <ArrowRight size={14} />
        </a>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  const [activePlan, setActivePlan] = useState(1); // Standard by default

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-radial-gold opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" />
            <Sparkles className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              Investment Plans
            </span>
            <Sparkles className="text-gold w-5 h-5" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Choose Your <span className="gold-text">Plan</span>
          </h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">
            Transparent pricing, exceptional value. Every plan includes our
            signature cinematic quality.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              index={i}
              isActive={activePlan === i}
              onHover={() => setActivePlan(i)}
            />
          ))}
        </div>

        {/* Custom plan note */}
        <motion.p
          className="text-center text-sm text-[#B8B8B8] mt-10 md:mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          Need a custom plan?{" "}
          <a
            href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20need%20a%20custom%20plan."
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            Let&apos;s talk →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
