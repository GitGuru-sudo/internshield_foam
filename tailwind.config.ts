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
        backdrop: "#0A0A0A",
        surface: "#1A1A1A",
        border: "#2A2A2A",
        accent: "#EF4444",
        "accent-hover": "#DC2626",
        shield: "#3B82F6",
        muted: "#A3A3A3",
        "muted-light": "#525252",
      },
    },
  },
  plugins: [],
};
export default config;
