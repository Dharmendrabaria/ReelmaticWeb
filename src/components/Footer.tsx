"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  ArrowUp,
  Heart,
} from "lucide-react";

const InstagramIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const footerLinks = {
  services: [
    "Instagram Reels",
    "Social Media Growth",
    "Hotel Branding",
    "Business Branding",
    "Product Reels",
    "Wedding Reels",
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0a0a0a] border-t border-gold/10 pt-16 pb-28 md:pb-8">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Image
              src="/logo.png"
              alt="REELMATIC"
              width={150}
              height={45}
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm text-[#B8B8B8] leading-relaxed mb-4">
              Turning Moments Into Viral Stories. Premium reel creation & video
              marketing agency.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/reelmatic_i"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-pink-400 hover:border-pink-400/30 transition-all"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-400/30 transition-all"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+918469221970"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-blue-400 hover:border-blue-400/30 transition-all"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:hello@reelmatic.in"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-amber-400 hover:border-amber-400/30 transition-all"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-sm text-[#B8B8B8] hover:text-gold transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#B8B8B8] hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+918469221970"
                  className="text-sm text-[#B8B8B8] hover:text-gold transition-colors"
                >
                  +91 84692 21970
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:hello@reelmatic.in"
                  className="text-sm text-[#B8B8B8] hover:text-gold transition-colors"
                >
                  hello@reelmatic.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                <a
                  href="https://instagram.com/reelmatic_i"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#B8B8B8] hover:text-gold transition-colors"
                >
                  @reelmatic_i
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#B8B8B8]">
                  Ahmedabad, Gujarat, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="cinematic-line w-full mb-6" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#B8B8B8]/60">
            © {new Date().getFullYear()} REELMATIC. All rights reserved. Crafted
            with{" "}
            <Heart size={10} className="inline text-gold" fill="currentColor" />{" "}
            in India.
          </p>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/60 hover:border-gold/50 hover:text-gold hover:bg-gold/5 transition-all"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
