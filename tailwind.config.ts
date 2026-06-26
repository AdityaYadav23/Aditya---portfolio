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
        background: "#0A0A0F",
        surface: "#111118",
        "surface-2": "#16161F",
        "surface-3": "#1C1C28",
        border: "#1E1E2E",
        "border-hover": "#2A2A3E",
        accent: "#4F8EF7",
        "accent-dim": "#3A6FD4",
        "accent-glow": "rgba(79,142,247,0.15)",
        "accent-2": "#7C5CFC",
        "text-primary": "#F0F0F8",
        "text-secondary": "#9090A8",
        "text-tertiary": "#5A5A72",
        success: "#22C55E",
        warning: "#F59E0B",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'DM Sans'", "Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(79,142,247,0.12) 0%, transparent 60%)",
        "card-gradient": "linear-gradient(135deg, rgba(79,142,247,0.06) 0%, rgba(124,92,252,0.04) 100%)",
        "accent-gradient": "linear-gradient(135deg, #4F8EF7 0%, #7C5CFC 100%)",
        "section-glow": "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(79,142,247,0.06) 0%, transparent 70%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        glowPulse: { "0%,100%": { opacity: "0.4" }, "50%": { opacity: "0.8" } },
      },
      boxShadow: {
        "card": "0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)",
        "card-hover": "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(79,142,247,0.2)",
        "accent": "0 0 20px rgba(79,142,247,0.3)",
        "glow": "0 0 40px rgba(79,142,247,0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
