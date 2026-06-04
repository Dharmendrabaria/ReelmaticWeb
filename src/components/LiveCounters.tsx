"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, SmilePlus, Eye } from "lucide-react";

function AnimatedCounter({
  end,
  suffix = "",
  duration = 2.5,
}: {
  end: number;
  suffix?: string;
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
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  {
    icon: Rocket,
    value: 25,
    suffix: "+",
    label: "Projects Completed",
    description: "Successful projects delivered",
    gradient: "from-amber-500/20 to-orange-600/20",
  },
  {
    icon: SmilePlus,
    value: 18,
    suffix: "+",
    label: "Happy Clients",
    description: "Satisfied business partners",
    gradient: "from-emerald-500/20 to-teal-600/20",
  },
  {
    icon: Eye,
    value: 500,
    suffix: "K+",
    label: "Total Views Generated",
    description: "Across all social platforms",
    gradient: "from-blue-500/20 to-purple-600/20",
  },
];

export default function LiveCounters() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  return (
    <section className="relative py-16 md:py-24 px-4 md:px-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={sectionRef} className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="counter-card rounded-2xl p-6 md:p-8 text-center group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                  <stat.icon className="text-gold w-6 h-6" />
                </div>
              </div>

              {/* Number */}
              <div className="text-4xl sm:text-3xl md:text-5xl font-bold gold-text mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <h3 className="text-sm md:text-base font-semibold text-white mb-1">
                {stat.label}
              </h3>
              <p className="text-xs text-[#B8B8B8]/60 hidden md:block">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
