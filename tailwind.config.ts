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
        cream: {
          DEFAULT: "#FBF7EE",
          dark: "#F2E9D8",
          card: "#FFFDF8",
        },
        ink: {
          DEFAULT: "#181816",
          muted: "#4C4A43",
          subtle: "#737067",
        },
        teal: {
          DEFAULT: "#0F5C5B",
          dark: "#0B4443",
          light: "#E3F0EE",
        },
        ochre: {
          DEFAULT: "#B56E1D",
          light: "#F8ECDA",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        notebook: "4px 4px 0px #181816",
        "notebook-sm": "3px 3px 0px #181816",
        "notebook-teal": "4px 4px 0px #0F5C5B",
      },
    },
  },
  plugins: [],
};

export default config;
