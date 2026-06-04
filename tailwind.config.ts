import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#CBA98B",
          light: "#D8B08C",
          dark: "#A77A5A",
        },
        bronze: {
          DEFAULT: "#A77A5A",
          light: "#B8956E",
          dark: "#8B6243",
        },
        surface: {
          DEFAULT: "#121212",
          dark: "#050505",
          light: "#1a1a1a",
          lighter: "#222222",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "slide-down": "slideDown 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        glow: "glow 2s ease-in-out infinite alternate",
        shimmer: "shimmer 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(203, 169, 139, 0.1)" },
          "100%": { boxShadow: "0 0 40px rgba(203, 169, 139, 0.3)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(203, 169, 139, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(203, 169, 139, 0)" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(203, 169, 139, 0.3)" },
          "50%": { borderColor: "rgba(203, 169, 139, 0.8)" },
        },
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #A77A5A, #CBA98B, #D8B08C)",
        "gradient-dark": "linear-gradient(180deg, #050505, #121212)",
        "gradient-radial-gold":
          "radial-gradient(ellipse at center, rgba(203,169,139,0.15) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};
export default config;
