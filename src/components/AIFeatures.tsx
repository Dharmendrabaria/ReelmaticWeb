"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, ChevronRight, Lightbulb, Wand2, Copy, Check, RotateCcw, Package, HelpCircle } from "lucide-react";

const businessTypes = ["Restaurant / Cafe","Hotel / Resort","Gym / Fitness","Real Estate","Jewelry Store","Fashion Brand","Car Dealership","Beauty Salon","Interior Design","Tech Startup","Wedding Planner","Educational Institute"];

const contentDatabase: Record<string, { hooks: string[]; ideas: string[]; captions: string[]; trending: string[] }> = {
  "Restaurant / Cafe": {
    hooks: ["POV: You just found the best café in town 🍕","This dish has a 2-hour waitlist… here's why 🤤","Stop scrolling — this food is unreal 🔥"],
    ideas: ["Behind-the-scenes kitchen montage with sizzling sounds","Customer reaction compilation reel","Chef's special plating process in slow motion","Before & after restaurant makeover reveal"],
    captions: ["Where every bite tells a story 🍽️✨ #FoodieReels","Good food, great vibes, unforgettable moments 🔥 #ViralFood"],
    trending: ["Talking food trend with voiceover","ASMR cooking close-ups","Menu reveal with cinematic transitions"],
  },
  "Hotel / Resort": {
    hooks: ["Welcome to paradise… but better 🏝️","This hotel room costs ₹50,000/night. Watch why 👀","POV: You're checking into luxury 🌟"],
    ideas: ["Cinematic drone walkthrough of the entire property","Sunrise to sunset timelapse from the best suite","Amenities showcase with trending audio","Guest testimonial reaction compilation"],
    captions: ["Luxury isn't a price tag — it's a feeling ✨ #HotelReels","Where every stay becomes a story 🏨 #LuxuryTravel"],
    trending: ["Room reveal trend","Drone + walk-in hybrid shots","Ambient luxury lifestyle reels"],
  },
  "Gym / Fitness": {
    hooks: ["This transformation took 90 days 💪","Your excuses just expired 🔥","POV: When the pre-workout hits 😤"],
    ideas: ["30-day transformation timelapse","Workout routine showcase with energetic music","Trainer spotlight with motivational overlay","Gym tour with cinematic transitions"],
    captions: ["Results speak louder than words 💪 #FitnessReels","Your body is a project — invest in it 🏋️ #GymMotivation"],
    trending: ["Before/after split screen","POV workout trend","Gym aesthetic B-roll compilations"],
  },
};

const defaultContent = {
  hooks: ["POV: You just discovered your next obsession 🔥","Stop scrolling — this will blow your mind 👀","Everyone's talking about this… here's why ✨"],
  ideas: ["Behind-the-scenes day-in-the-life montage","Before & after transformation reveal","Customer testimonial compilation with trending audio","Product/service showcase with cinematic transitions"],
  captions: ["Excellence isn't accidental — it's crafted ✨ #ReelmaticCreations","Your brand deserves to be seen 🎬 #ContentCreator"],
  trending: ["POV storytelling trend","Cinematic B-roll compilation","Trending audio + brand message overlay"],
};

const quizQuestions = [
  { question: "What type of business do you have?", options: ["Restaurant / Food","Service Business","Retail / Product","Real Estate / Property"] },
  { question: "What's your primary goal?", options: ["Brand Awareness","Lead Generation","Social Media Growth","Event Coverage"] },
  { question: "What's your monthly budget?", options: ["Under ₹7,000","₹7,000 - ₹9,000","₹9,000 - ₹12,000","Custom / Flexible"] },
];

export default function AIFeatures() {
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [generatedContent, setGeneratedContent] = useState<{ hooks: string[]; ideas: string[]; captions: string[]; trending: string[] } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const generateContent = () => {
    if (!selectedBusiness) return;
    setIsGenerating(true);
    setGeneratedContent(null);
    setTimeout(() => {
      setGeneratedContent(contentDatabase[selectedBusiness] || defaultContent);
      setIsGenerating(false);
    }, 1800);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const answerQuiz = (answer: string) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const budgetAnswer = newAnswers[2];
      if (budgetAnswer === "Under ₹7,000") setRecommendation("Basic");
      else if (budgetAnswer === "₹7,000 - ₹9,000") setRecommendation("Standard");
      else setRecommendation("Premium");
      setShowQuizResult(true);
    }
  };

  const resetQuiz = () => { setQuizStep(0); setQuizAnswers([]); setRecommendation(null); setShowQuizResult(false); };

  const planDetails: Record<string, { price: string; features: string[] }> = {
    Basic: { price: "₹6,999", features: ["6 Reels","4 Posts","Basic Editing","iPhone Shoot"] },
    Standard: { price: "₹8,999", features: ["10 Reels","6 Posts","Trendy Captions","Pro Editing"] },
    Premium: { price: "₹9,999", features: ["12 Reels","8 Posts","Creative Ideas","Ad Guidance"] },
  };

  return (
    <section id="ai-tools" className="section-padding relative bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div ref={headerRef} className="text-center mb-12 md:mb-16" initial={{ opacity: 0, y: 20 }} animate={isHeaderInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" /><Brain className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">AI-Powered Tools</span>
            <Brain className="text-gold w-5 h-5" /><div className="cinematic-line w-12" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">Smart <span className="gold-text">AI Tools</span></h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">Get instant content ideas and find your perfect plan with our AI-powered tools.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Content Generator */}
          <motion.div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center"><Lightbulb className="w-5 h-5 text-purple-400" /></div>
              <div><h3 className="text-lg font-bold text-white">Content Idea Generator</h3><p className="text-xs text-[#B8B8B8]">Get viral reel ideas for your business</p></div>
            </div>

            <div className="mb-4">
              <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">Your Business Type</label>
              <select value={selectedBusiness} onChange={(e) => { setSelectedBusiness(e.target.value); setGeneratedContent(null); }}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-purple-400/40 focus:outline-none focus:ring-1 focus:ring-purple-400/20 transition-all appearance-none cursor-pointer">
                <option value="" className="bg-[#121212]">Select your business type</option>
                {businessTypes.map((type) => (<option key={type} value={type} className="bg-[#121212]">{type}</option>))}
              </select>
            </div>

            <button onClick={generateContent} disabled={!selectedBusiness || isGenerating} className="btn-primary w-full !bg-gradient-to-r !from-purple-600 !to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed mb-6">
              {isGenerating ? (<motion.span className="flex items-center gap-2" animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1, repeat: Infinity }}><Wand2 size={14} className="animate-spin" /> Generating Ideas...</motion.span>)
              : (<span className="flex items-center gap-2"><Sparkles size={14} /> Generate Ideas</span>)}
            </button>

            <AnimatePresence>
              {generatedContent && (
                <motion.div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                  {[
                    { label: "🎣 Viral Hooks", items: generatedContent.hooks, prefix: "hook" },
                    { label: "💡 Reel Ideas", items: generatedContent.ideas, prefix: "idea" },
                    { label: "✍️ Captions", items: generatedContent.captions, prefix: "caption" },
                    { label: "🔥 Trending Concepts", items: generatedContent.trending, prefix: "trending" },
                  ].map((section) => (
                    <div key={section.label}>
                      <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">{section.label}</h4>
                      {section.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between bg-white/5 rounded-lg p-3 mb-2 group hover:bg-white/8 transition-colors">
                          <p className="text-sm text-white/80 flex-1 pr-2">{item}</p>
                          <button onClick={() => copyToClipboard(item, `${section.prefix}-${i}`)} className="ml-2 text-white/30 hover:text-gold transition-colors flex-shrink-0">
                            {copiedIndex === `${section.prefix}-${i}` ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Package Recommender */}
          <motion.div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center"><Package className="w-5 h-5 text-gold" /></div>
              <div><h3 className="text-lg font-bold text-white">Package Recommender</h3><p className="text-xs text-[#B8B8B8]">Find the perfect plan for your needs</p></div>
            </div>

            <AnimatePresence mode="wait">
              {showQuizResult && recommendation ? (
                <motion.div key="result" className="text-center py-6" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <motion.div className="w-20 h-20 rounded-full bg-gold/10 border-2 border-gold/40 flex items-center justify-center mx-auto mb-5" animate={{ boxShadow: ["0 0 0 0 rgba(203,169,139,0)","0 0 0 15px rgba(203,169,139,0)"] }} transition={{ duration: 2, repeat: Infinity }}>
                    <Sparkles className="w-8 h-8 text-gold" />
                  </motion.div>
                  <h4 className="text-lg font-bold text-white mb-2">We Recommend</h4>
                  <p className="text-3xl font-display font-bold gold-text mb-2">{recommendation} Plan</p>
                  <p className="text-2xl font-bold text-white mb-4">{planDetails[recommendation]?.price}<span className="text-sm text-[#B8B8B8] font-normal"> / month</span></p>
                  
                  <div className="bg-white/5 rounded-xl p-4 mb-6 text-left max-w-xs mx-auto">
                    {planDetails[recommendation]?.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 py-1.5">
                        <Check className="w-4 h-4 text-gold flex-shrink-0" />
                        <span className="text-sm text-[#B8B8B8]">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 justify-center flex-wrap">
                    <a href="#pricing" className="btn-primary text-xs">View Plan Details</a>
                    <button onClick={resetQuiz} className="btn-secondary text-xs"><RotateCcw size={14} className="mr-1" /> Retake</button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex items-center gap-2 mb-6">
                    {quizQuestions.map((_, i) => (<div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${i <= quizStep ? "bg-gradient-to-r from-bronze to-gold" : "bg-white/10"}`} />))}
                  </div>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-1"><HelpCircle className="w-4 h-4 text-gold/60" /><span className="text-xs text-gold/60">Question {quizStep + 1} of {quizQuestions.length}</span></div>
                    <h4 className="text-lg font-bold text-white">{quizQuestions[quizStep].question}</h4>
                  </div>
                  <div className="space-y-3">
                    {quizQuestions[quizStep].options.map((option) => (
                      <motion.button key={option} onClick={() => answerQuiz(option)}
                        className="w-full text-left flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-white/80 hover:border-gold/30 hover:bg-gold/5 hover:text-gold transition-all duration-300 group active:scale-[0.98]"
                        whileHover={{ x: 4 }}>
                        {option}<ChevronRight size={16} className="text-white/20 group-hover:text-gold transition-colors" />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
