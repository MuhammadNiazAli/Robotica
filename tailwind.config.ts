import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "cursive"],
        heading: ["'Orbitron'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        void: "#020408",
        abyss: "#040b12",
        carbon: "#080f18",
        steel: "#0d1a26",
        slate: "#112233",
        accent: {
          DEFAULT: "#00d4ff",
          dim: "#0099cc",
          bright: "#33e0ff",
          glow: "#00d4ff33",
        },
        plasma: {
          DEFAULT: "#ff6b35",
          dim: "#cc4422",
          bright: "#ff8855",
        },
        chrome: {
          DEFAULT: "#c8d8e8",
          dim: "#8899aa",
          bright: "#e8f0f8",
        },
        neon: {
          green: "#39ff14",
          purple: "#bf00ff",
          amber: "#ffb700",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse at center, rgba(0,212,255,0.08) 0%, transparent 70%)",
        "hero-gradient":
          "linear-gradient(135deg, #020408 0%, #040b12 40%, #020408 100%)",
      },
      backgroundSize: {
        grid: "60px 60px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "scan-line": "scanLine 4s linear infinite",
        "data-stream": "dataStream 2s linear infinite",
        "border-trace": "borderTrace 3s linear infinite",
        "glitch": "glitch 0.3s ease-in-out",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.7s ease-out forwards",
        "slide-in-right": "slideInRight 0.7s ease-out forwards",
        "counter": "counter 2s ease-out forwards",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh)", opacity: "0" },
        },
        dataStream: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        borderTrace: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "200% 0%" },
        },
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "accent-sm": "0 0 10px rgba(0,212,255,0.3)",
        "accent-md": "0 0 25px rgba(0,212,255,0.4)",
        "accent-lg": "0 0 50px rgba(0,212,255,0.3)",
        "plasma-sm": "0 0 10px rgba(255,107,53,0.3)",
        "plasma-md": "0 0 25px rgba(255,107,53,0.4)",
        "card": "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
        "card-hover": "0 16px 48px rgba(0,0,0,0.8), 0 0 30px rgba(0,212,255,0.15)",
      },
    },
  },
  plugins: [],
};
export default config;
