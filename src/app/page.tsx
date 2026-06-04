"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LiveCounters from "@/components/LiveCounters";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import AIFeatures from "@/components/AIFeatures";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import InstallPrompt from "@/components/InstallPrompt";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <ServiceWorkerRegistration />
      <InstallPrompt />
      <Navbar />

      <main>
        <Hero />

        {/* Live Counters */}
        <LiveCounters />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <Services />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <Portfolio />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <Pricing />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <Testimonials />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <About />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <AIFeatures />

        <div className="relative py-4">
          <div className="cinematic-line w-full" />
        </div>

        <Contact />
      </main>

      <Footer />

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Floating WhatsApp (Desktop) */}
      <FloatingWhatsApp />

      {/* Back to Top Button */}
      <BackToTop />
    </>
  );
}
