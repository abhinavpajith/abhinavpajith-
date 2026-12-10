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
        // New Copper Trace & Silicon Ivory Hero Palette
        pcbCopper: "#B84A27",
        siliconIvory: "#FAF6F0",
        carbonInk: "#181615",
        oatmeal: "#EFE7DC",
        scopeTeal: "#1E5B53",
        mutedInk: "#5C554E",

        // Existing tokens kept so lower sections don't break during redesign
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