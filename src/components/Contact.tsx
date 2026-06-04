"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  User,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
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

const contactMethods = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 84692 21970",
    href: "https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project.",
    color: "from-green-500/20 to-green-600/20",
    borderColor: "border-green-500/30",
    iconColor: "text-green-400",
  },
  {
    icon: Phone,
    label: "Call Now",
    value: "+91 84692 21970",
    href: "tel:+918469221970",
    color: "from-blue-500/20 to-blue-600/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-400",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@reelmatic_i",
    href: "https://instagram.com/reelmatic_i",
    color: "from-pink-500/20 to-purple-600/20",
    borderColor: "border-pink-500/30",
    iconColor: "text-pink-400",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@reelmatic.in",
    href: "mailto:hello@reelmatic.in",
    color: "from-amber-500/20 to-orange-600/20",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-400",
  },
];

const serviceOptions = [
  "Instagram Reels",
  "Social Media Growth",
  "Hotel Branding",
  "Business Branding",
  "Product Reels",
  "Wedding Reels",
  "Couple Reels",
  "Birthday Reels",
  "Car Delivery Reels",
  "Home Interior Reels",
  "Political Campaign",
  "Festival Reels",
  "Custom Project",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send data to backend API
      await fetch("http://localhost:5000/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.error("Failed to save lead:", err);
    }

    // Open WhatsApp
    const whatsappMessage = `New Lead from REELMATIC Website:%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0AService: ${formData.service}%0AMessage: ${formData.message}`;
    window.open(
      `https://wa.me/918469221970?text=${whatsappMessage}`,
      "_blank"
    );
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding relative bg-[#050505]">
      {/* Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial-gold opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16"
          initial={{ opacity: 1 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="cinematic-line w-12" />
            <Sparkles className="text-gold w-5 h-5" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold/70">
              Get In Touch
            </span>
            <Sparkles className="text-gold w-5 h-5" />
            <div className="cinematic-line w-12" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Let&apos;s Create <span className="gold-text">Together</span>
          </h2>
          <p className="text-[#B8B8B8] max-w-xl mx-auto text-sm md:text-base">
            Ready to elevate your brand? Get in touch and let&apos;s discuss
            how we can make your vision a reality.
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 1 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {contactMethods.map((method, i) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.label === "Instagram" ? "_blank" : undefined}
              rel={method.label === "Instagram" ? "noopener noreferrer" : undefined}
              className={`glass-card rounded-xl p-5 text-center group hover:border-gold/20 transition-all duration-500 cursor-pointer`}
              initial={{ opacity: 1 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${method.color} ${method.borderColor} border flex items-center justify-center mx-auto mb-3`}
              >
                <method.icon className={`w-5 h-5 ${method.iconColor}`} />
              </div>
              <h4 className="text-sm font-semibold text-white mb-1">
                {method.label}
              </h4>
              <p className="text-xs text-[#B8B8B8]">{method.value}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* Main Contact Area */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3 glass-card rounded-2xl p-8 relative overflow-hidden"
            initial={{ opacity: 1 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            <h3 className="text-xl font-bold text-white mb-6">
              Send Us a Message
            </h3>

            {submitted ? (
              <motion.div
                className="flex flex-col items-center justify-center py-16 text-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 className="w-16 h-16 text-gold mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">
                  Thank You!
                </h4>
                <p className="text-[#B8B8B8] text-sm">
                  We&apos;ve received your message. Our team will get back to you
                  within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">
                      Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-all"
                        placeholder="Your Name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">
                    Service
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                    <select
                      required
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-white focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-all appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#121212]">
                        Select a Service
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#121212]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#B8B8B8] tracking-wider uppercase mb-2 block">
                    Message
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full group">
                  Send Message
                  <Send
                    size={14}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>
            )}
          </motion.div>

          {/* Map & Additional Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 1 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {/* Google Maps */}
            <div className="glass-card rounded-2xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9035129969586!2d72.5312!3d23.0225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAxJzIxLjAiTiA3MsKwMzEnNTIuMyJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Location Info */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Our Location
                  </h4>
                  <p className="text-xs text-[#B8B8B8]">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>
              <div className="cinematic-line w-full my-4" />
              <p className="text-xs text-[#B8B8B8] leading-relaxed">
                Available for projects across India. Remote collaboration
                for international clients.
              </p>
            </div>

            {/* Quick WhatsApp CTA */}
            <a
              href="https://wa.me/918469221970?text=Hello%20REELMATIC%2C%20I%20want%20to%20discuss%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="block glass-card rounded-2xl p-6 group hover:border-green-500/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Chat on WhatsApp
                  </h4>
                  <p className="text-xs text-[#B8B8B8]">
                    Get instant response. We reply within 5 minutes!
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-green-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
