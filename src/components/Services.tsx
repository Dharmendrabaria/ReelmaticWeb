"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import {
  Film,
  TrendingUp,
  Building2,
  Briefcase,
  ShoppingBag,
  Heart,
  Cake,
  Car,
  Home,
  Landmark,
  PartyPopper,
  Users,
  Camera,
} from "lucide-react";

const services = [
  {
    icon: Film,
    title: "Instagram Reels",
    description:
      "Scroll-stopping reels that capture attention and drive engagement. Trendy, cinematic, and viral-ready.",
    gradient: "from-amber-500/20 to-orange-600/20",
    accentColor: "rgba(245, 158, 11, 0.3)",
  },
  {
    icon: TrendingUp,
    title: "Social Media Growth",
    description:
      "Strategic content planning and execution to grow your audience organically and build brand authority.",
    gradient: "from-emerald-500/20 to-teal-600/20",
    accentColor: "rgba(16, 185, 129, 0.3)",
  },
  {
    icon: Building2,
    title: "Hotel Branding",
    description:
      "Luxury visual storytelling for hotels & resorts. Showcase your property with cinematic walkthroughs.",
    gradient: "from-blue-500/20 to-indigo-600/20",
    accentColor: "rgba(59, 130, 246, 0.3)",
  },
  {
    icon: Briefcase,
    title: "Business Branding",
    description:
      "Complete video branding solutions to establish your business identity and attract premium clients.",
    gradient: "from-purple-500/20 to-violet-600/20",
    accentColor: "rgba(139, 92, 246, 0.3)",
  },
  {
    icon: ShoppingBag,
    title: "Product Reels",
    description:
      "Eye-catching product videos that boost conversions. From unboxing to lifestyle - we make products shine.",
    gradient: "from-pink-500/20 to-rose-600/20",
    accentColor: "rgba(236, 72, 153, 0.3)",
  },
  {
    icon: Heart,
    title: "Wedding Reels",
    description:
      "Cinematic wedding highlights that capture every precious moment. Timeless memories, beautifully told.",
    gradient: "from-red-500/20 to-pink-600/20",
    accentColor: "rgba(239, 68, 68, 0.3)",
  },
  {
    icon: Users,
    title: "Couple Reels",
    description:
      "Romantic and creative couple videos that tell your love story in the most beautiful way possible.",
    gradient: "from-rose-500/20 to-red-600/20",
    accentColor: "rgba(244, 63, 94, 0.3)",
  },
  {
    icon: Cake,
    title: "Birthday Reels",
    description:
      "Fun, creative birthday celebration reels. Make every birthday milestone unforgettable with cinematic edits.",
    gradient: "from-yellow-500/20 to-amber-600/20",
    accentColor: "rgba(234, 179, 8, 0.3)",
  },
  {
    icon: Car,
    title: "Car Delivery Reels",
    description:
      "Premium car delivery and reveal videos. Capture the excitement of new beginnings on four wheels.",
    gradient: "from-slate-400/20 to-zinc-600/20",
    accentColor: "rgba(148, 163, 184, 0.3)",
  },
  {
    icon: Home,
    title: "Home Interior Reels",
    description:
      "Stunning interior walkthrough videos. Showcase spaces with smooth cinematic camera movements.",
    gradient: "from-orange-500/20 to-amber-600/20",
    accentColor: "rgba(249, 115, 22, 0.3)",
  },
  {
    icon: Landmark,
    title: "Political Campaigns",
    description:
      "Powerful political campaign videos that connect leaders with their audience. Impactful storytelling.",
    gradient: "from-blue-600/20 to-sky-600/20",
    accentColor: "rgba(37, 99, 235, 0.3)",
  },
  {
    icon: PartyPopper,
    title: "Festival Reels",
    description:
      "Vibrant festival and event coverage. Capture the energy, colors, and spirit of every celebration.",
    gradient: "from-fuchsia-500/20 to-purple-600/20",
    accentColor: "rgba(217, 70, 239, 0.3)",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  }, []);

  // Calculate 3D rotation based on mouse position
  const rotateX = isHovered ? ((mousePos.y - 100) / 100) * -5 : 0;
  const rotateY = isHovered ? ((mousePos.x - 150) / 150) * 5 : 0;

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      style={{ perspective: "1000px" }}
    >
      <div
        className="service-card-3d relative glass-card rounded-xl p-6 md:p-7 h-full overflow-hidden cursor-pointer"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setMousePos({ x: 0, y: 0 });
        }}
      >
        {/* Mouse follow glow */}
        {isHovered && (
          <div
            className="absolute w-[200px] h-[200px] rounded-full pointer-events-none z-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle, ${service.accentColor}, transparent 70%)`,
              left: mousePos.x - 100,
              top: mousePos.y - 100,
            }}
          />
        )}

        {/* Animated border shimmer */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute inset-0 rounded-xl" style={{
            background: `linear-gradient(135deg, transparent 30%, ${service.accentColor} 50%, transparent 70%)`,
            backgroundSize: "200% 200%",
            animation: isHovered ? "shimmer 2s linear infinite" : "none",
          }} />
        </div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-[1px] h-8 bg-gradient-to-b from-gold/40 to-transparent transform group-hover:h-12 transition-all duration-500" />
          <div className="absolute top-0 right-0 h-[1px] w-8 bg-gradient-to-l from-gold/40 to-transparent transform group-hover:w-12 transition-all duration-500" />
        </div>

        {/* Floating Icon */}
        <div className="relative z-10 mb-5">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} border border-white/10 flex items-center justify-center group-hover:border-gold/30 transition-all duration-500 float-icon`}>
            <service.icon className="w-5 h-5 text-gold" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gold transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-sm text-[#B8B8B8] leading-relaxed mb-4">
            {service.description}
          </p>
          <div className="flex items-center gap-2 text-gold/70 text-xs tracking-wider uppercase group-hover:text-gold transition-colors duration-300">
            <span>View Details</span>
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </div>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/0 to-transparent group-hover:via-gold/50 transition-all duration-700" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial-gold opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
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
            <Camera className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              What We Offer
            </span>
            <Camera className="text-gold w-5 h-5" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Our <span className="gold-text">Services</span>
          </h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">
            From viral reels to complete brand storytelling — we craft content
            that converts viewers into customers.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
