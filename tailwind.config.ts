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
        // Primary Site-Wide Palette: Electric Vermilion & Pure White
        vermilion: "#E84C22",
        vermilionDark: "#C93B15",
        heroBg: "#E84C22",
        pcbCopper: "#E84C22",
        siliconIvory: "#FFFFFF",
        surface: "#F7F5F3",
        oatmeal: "#F7F5F3",
        ink: "#121212",
        carbonInk: "#121212",
        muted: "#52525B",
        mutedInk: "#52525B",

        // Remapped Legacy Tokens so all lower sections match automatically
        obsidian: "#FFFFFF",
        navySurface: "#F7F5F3",
        navyCard: "#FFFFFF",
        electric: "#E84C22",
        cyanAccent: "#C93B15",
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