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
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["Impact", "Trebuchet MS", "system-ui", "sans-serif"],
      },
      colors: {
        // Site-Wide Palette: Electric Vermilion & Pure White
        heroBg: "#E84C22",         // Vibrant Vermilion Orange
        pcbCopper: "#E84C22",      // Alias for compatibility
        siliconIvory: "#FFFFFF",   // Pure Crisp White
        carbonInk: "#121212",      // Deep Jet Ink
        oatmeal: "#F5F3F0",        // Soft Alabaster Card/Pill Surface
        scopeTeal: "#0F766E",      // Deep Teal Secondary Accent
        mutedInk: "#52525B",       // Clean Neutral Gray Body Text

        // Existing Dark Tokens (kept until lower sections are restyled)
        obsidian: "#070B14",
        navySurface: "#0D1424",
        navyCard: "#121C30",
        electric: "#38BDF8",
        cyanAccent: "#0EA5E9",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;