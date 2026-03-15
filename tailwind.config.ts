import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        foreground: "var(--text-primary)",
        accent: "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        "accent-pink": "var(--accent-pink)",
        border: "var(--border)",
        "border-hover": "var(--border-hover)",
        card: "var(--bg-card)",
        muted: "var(--text-muted)",
        score: {
          low:  "var(--score-low)",
          mid:  "var(--score-mid)",
          high: "var(--score-high)",
        },
        cat: {
          coding:   "var(--cat-coding)",
          creative: "var(--cat-creative)",
          analysis: "var(--cat-analysis)",
          task:     "var(--cat-task)",
          writing:  "var(--cat-writing)",
          other:    "var(--cat-other)",
        },
      },
      fontFamily: {
        display: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans:    ["var(--font-geist)", "system-ui", "sans-serif"],
        body:    ["var(--font-geist)", "system-ui", "sans-serif"],
        ui:      ["var(--font-geist)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm:  "var(--radius-sm)",
        md:  "var(--radius-md)",
        lg:  "var(--radius-lg)",
        xl:  "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
      },
      animation: {
        "gradient-pan": "gradient-pan 4s ease infinite",
        "mesh-drift":   "mesh-drift 20s ease-in-out infinite",
        "marquee":      "marquee 30s linear infinite",
        "shimmer":      "shimmer 1.8s ease-in-out infinite",
        "fade-up":      "fade-up 0.4s ease-out forwards",
        "chevron-bounce": "chevron-bounce 2s ease-in-out infinite",
      },
      keyframes: {
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":       { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "chevron-bounce": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.6" },
          "50%":       { transform: "translateY(8px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
