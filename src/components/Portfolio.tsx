"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, X, ChevronUp, ChevronDown } from "lucide-react";

const categories = [
  "All",
  "Business",
  "Hotel",
  "Product",
  "Political",
  "Wedding",
  "Couple",
  "Festival",
];

const portfolioItems = [
  {
    id: 1,
    title: "Royal Heritage Hotel",
    category: "Hotel",
    thumbnail: "🏨",
    color: "from-amber-900/50 to-amber-800/30",
    views: "2.5M",
    desc: "Cinematic walkthrough showcasing luxury suites and amenities",
  },
  {
    id: 2,
    title: "TechStart Brand Film",
    category: "Business",
    thumbnail: "🏢",
    color: "from-blue-900/50 to-blue-800/30",
    views: "1.8M",
    desc: "Corporate brand story highlighting innovation and team culture",
  },
  {
    id: 3,
    title: "Diamond Elegance",
    category: "Product",
    thumbnail: "💎",
    color: "from-purple-900/50 to-purple-800/30",
    views: "3.2M",
    desc: "Luxury jewelry showcase with cinematic close-up shots",
  },
  {
    id: 4,
    title: "Campaign Victory",
    category: "Political",
    thumbnail: "🏛",
    color: "from-red-900/50 to-red-800/30",
    views: "5.1M",
    desc: "Impactful political campaign video that went viral",
  },
  {
    id: 5,
    title: "Forever Yours",
    category: "Wedding",
    thumbnail: "💍",
    color: "from-rose-900/50 to-rose-800/30",
    views: "890K",
    desc: "Dreamy wedding highlights with cinematic color grading",
  },
  {
    id: 6,
    title: "Love Story",
    category: "Couple",
    thumbnail: "❤️",
    color: "from-pink-900/50 to-pink-800/30",
    views: "1.2M",
    desc: "Romantic pre-wedding reel capturing beautiful moments",
  },
  {
    id: 7,
    title: "Diwali Celebrations",
    category: "Festival",
    thumbnail: "🎉",
    color: "from-yellow-900/50 to-yellow-800/30",
    views: "2.1M",
    desc: "Vibrant festival video capturing the spirit of celebration",
  },
  {
    id: 8,
    title: "Skyline Residences",
    category: "Business",
    thumbnail: "🏙",
    color: "from-cyan-900/50 to-cyan-800/30",
    views: "1.5M",
    desc: "Real estate brand film with aerial cinematography",
  },
  {
    id: 9,
    title: "Artisan Watches",
    category: "Product",
    thumbnail: "⌚",
    color: "from-slate-800/50 to-slate-700/30",
    views: "980K",
    desc: "Premium watch showcase with macro cinematography",
  },
];

function ReelViewer({
  items,
  initialIndex,
  onClose,
}: {
  items: typeof portfolioItems;
  initialIndex: number;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, items.length - 1));
  }, [items.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown" || e.key === "ArrowRight") goNext();
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, goNext, goPrev]);

  // Touch/swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const item = items[currentIndex];

  return (
    <motion.div
      className="reel-viewer flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-50 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
      >
        <X size={18} />
      </button>

      {/* Navigation arrows - Desktop */}
      <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-50">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-30"
        >
          <ChevronUp size={18} />
        </button>
        <button
          onClick={goNext}
          disabled={currentIndex === items.length - 1}
          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-30"
        >
          <ChevronDown size={18} />
        </button>
      </div>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-50 text-xs text-white/50 tracking-wider">
        {currentIndex + 1} / {items.length}
      </div>

      {/* Reel Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          className="relative w-full max-w-sm md:max-w-md mx-4 aspect-[9/16] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Background */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${item.color} flex items-center justify-center`}
          >
            <span className="text-[120px] opacity-30">{item.thumbnail}</span>
          </div>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

          {/* Play button center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/50 flex items-center justify-center cursor-pointer hover:bg-gold/30 transition-all backdrop-blur-sm">
              <Play className="w-6 h-6 text-gold ml-1" fill="currentColor" />
            </div>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bronze to-gold flex items-center justify-center text-black text-xs font-bold">
                R
              </div>
              <span className="text-sm font-semibold text-white">REELMATIC</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
            <p className="text-sm text-white/60 mb-2">{item.desc}</p>
            <div className="flex items-center gap-3 text-xs text-white/40">
              <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
                {item.category}
              </span>
              <span>👁 {item.views} views</span>
            </div>
          </div>

          {/* Progress dots on right side (like Instagram) */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
            {items.map((_, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "h-5 bg-gold"
                    : "h-1 bg-white/30"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Swipe hint - Mobile */}
      <motion.div
        className="md:hidden absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/30 flex flex-col items-center gap-1"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronUp size={14} />
        <span>Swipe to navigate</span>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const filtered =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="section-padding relative bg-[#050505]">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bronze/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" />
            <Play className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              Our Work
            </span>
            <Play className="text-gold w-5 h-5" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Featured <span className="gold-text">Portfolio</span>
          </h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">
            A showcase of our finest cinematic work — each project crafted to
            captivate and convert.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10 md:mb-12 px-2"
          initial={{ opacity: 0, y: 15 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 md:px-4 py-2 text-[10px] md:text-xs tracking-wider uppercase rounded-full border transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-gold/20 border-gold/50 text-gold"
                  : "border-white/10 text-white/50 hover:border-gold/30 hover:text-gold/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5"
          layout
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              className="group relative cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              layout
              onClick={() => {
                const idx = filtered.indexOf(item);
                setSelectedIndex(idx);
              }}
            >
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg shadow-black/50">
                {/* Thumbnail Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} flex items-center justify-center`}
                >
                  <span className="text-5xl md:text-6xl opacity-50 group-hover:scale-125 transition-transform duration-700">
                    {item.thumbnail}
                  </span>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-100 scale-75 backdrop-blur-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Play className="w-4 h-4 md:w-5 md:h-5 text-gold ml-0.5" fill="currentColor" />
                  </motion.div>
                </div>

                {/* Views Badge */}
                <div className="absolute top-2 right-2 md:top-3 md:right-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[10px] md:text-xs text-gold/80 border border-gold/20">
                  👁 {item.views}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                  <div className="text-[10px] text-gold/70 tracking-wider uppercase mb-0.5">
                    {item.category}
                  </div>
                  <h3 className="text-white font-semibold text-sm md:text-lg leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-[10px] md:text-xs line-clamp-1 mt-0.5 hidden sm:block">
                    {item.desc}
                  </p>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-gold/30 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Fullscreen Reel Viewer Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <ReelViewer
            items={filtered}
            initialIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
