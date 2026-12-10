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
        // Hero Palette (Swap heroBg hex anytime to change the main backdrop color)
        heroBg: "#114B46",         // Deep Signal Teal (replaces orange/saffron)
        pcbCopper: "#114B46",      // Kept as alias so existing classes stay in sync
        siliconIvory: "#FAF6F0",   // Right Panel & Giant 'ABHINAV' Text
        carbonInk: "#181615",      // Dark Text & Primary Buttons
        oatmeal: "#EFE7DC",        // Resume Card Background
        scopeTeal: "#1E5B53",      // Accent Highlights
        mutedInk: "#5C554E",       // Secondary Text

        // Lower Sections Dark Theme Tokens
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