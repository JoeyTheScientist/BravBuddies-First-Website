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
        // Brand palette
        "brand-darkest": "#293533",
        "brand-dark": "#40514e",
        "brand-teal": "#576d69",
        "brand-gold": "#cbb26b",
        "brand-gold-dark": "#be9e45",
        "brand-gold-light": "#d8c691",
        "brand-cream": "#FAF7F2",
      },
      fontFamily: {
        alice: ["var(--font-alice)", "Georgia", "serif"],
        barlow: ["var(--font-barlow)", "system-ui", "sans-serif"],
        "barlow-condensed": [
          "var(--font-barlow-condensed)",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
