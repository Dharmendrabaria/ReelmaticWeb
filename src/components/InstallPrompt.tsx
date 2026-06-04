"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Zap, Smartphone, Wifi } from "lucide-react";
import Image from "next/image";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    // Check if already installed
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    if (isStandalone) return;

    // Check if dismissed this session
    if (sessionStorage.getItem("pwa-dismissed")) return;

    // Check if already installed (stored flag)
    if (localStorage.getItem("pwa-installed")) return;

    // Detect iOS
    const ua = navigator.userAgent;
    const isIOSDevice = /iPhone|iPad|iPod/.test(ua) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    // Listen for beforeinstallprompt (Chrome/Edge/Samsung)
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredPrompt.current = e as BeforeInstallPromptEvent;
      // Show prompt after 2 seconds
      setTimeout(() => setShowPrompt(true), 2000);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // For iOS, show custom instructions after 2 seconds
    if (isIOSDevice) {
      setTimeout(() => setShowPrompt(true), 2000);
    }

    // Listen for successful install
    window.addEventListener("appinstalled", () => {
      setShowPrompt(false);
      localStorage.setItem("pwa-installed", "true");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt.current) {
      await deferredPrompt.current.prompt();
      const choice = await deferredPrompt.current.userChoice;
      if (choice.outcome === "accepted") {
        localStorage.setItem("pwa-installed", "true");
        setShowPrompt(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
      deferredPrompt.current = null;
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    sessionStorage.setItem("pwa-dismissed", "true");
  };

  return (
    <>
      {/* Install Prompt */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={handleDismiss}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Card */}
            <motion.div
              className="relative w-full max-w-sm bg-[#121212]/95 backdrop-blur-2xl border border-gold/20 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
              initial={{ y: 100, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 100, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

              {/* Close button */}
              <button
                onClick={handleDismiss}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all z-10"
              >
                <X size={14} />
              </button>

              <div className="p-6 pt-8 text-center">
                {/* Logo */}
                <motion.div
                  className="w-20 h-20 rounded-2xl mx-auto mb-5 overflow-hidden border-2 border-gold/30 shadow-lg shadow-gold/10"
                  animate={{ boxShadow: ["0 0 20px rgba(203,169,139,0.1)", "0 0 40px rgba(203,169,139,0.2)", "0 0 20px rgba(203,169,139,0.1)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Image
                    src="/app-icon.png"
                    alt="REELMATIC"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <h3 className="text-lg font-bold text-white mb-2">
                  Install <span className="gold-text">REELMATIC</span>
                </h3>
                <p className="text-sm text-[#B8B8B8] mb-5 leading-relaxed">
                  Install REELMATIC App for faster access and a better experience.
                </p>

                {/* Benefits */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { icon: Zap, label: "Faster" },
                    { icon: Smartphone, label: "App-like" },
                    { icon: Wifi, label: "Offline" },
                  ].map((benefit) => (
                    <div key={benefit.label} className="flex flex-col items-center gap-1.5 py-2 px-2 rounded-lg bg-white/5 border border-white/5">
                      <benefit.icon className="w-4 h-4 text-gold/70" />
                      <span className="text-[10px] text-white/50">{benefit.label}</span>
                    </div>
                  ))}
                </div>

                {isIOS ? (
                  /* iOS Instructions */
                  <div className="text-left bg-white/5 rounded-xl p-4 mb-4 border border-white/5">
                    <p className="text-xs text-gold/80 font-semibold mb-2">To install on iPhone:</p>
                    <ol className="text-xs text-[#B8B8B8] space-y-1.5 list-decimal list-inside">
                      <li>Tap the <span className="text-white">Share</span> button <span className="text-gold">⬆</span></li>
                      <li>Scroll and tap <span className="text-white">&quot;Add to Home Screen&quot;</span></li>
                      <li>Tap <span className="text-white">&quot;Add&quot;</span></li>
                    </ol>
                  </div>
                ) : (
                  /* Install Button */
                  <button
                    onClick={handleInstall}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-bronze to-gold text-black text-sm font-semibold tracking-wider uppercase transition-all hover:shadow-lg hover:shadow-gold/20 active:scale-[0.98] mb-3"
                  >
                    <Download size={16} />
                    🚀 Install Now
                  </button>
                )}

                <button
                  onClick={handleDismiss}
                  className="text-xs text-white/30 hover:text-white/50 transition-colors"
                >
                  Not now
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed top-6 left-1/2 z-[201] -translate-x-1/2"
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#121212]/95 backdrop-blur-2xl border border-green-500/30 shadow-2xl shadow-black/50">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 flex-shrink-0">
                ✅
              </div>
              <div>
                <p className="text-sm font-semibold text-white">REELMATIC Installed Successfully</p>
                <p className="text-xs text-green-400/70">Enjoy a faster experience</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
