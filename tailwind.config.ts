import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0EA5E9",
        darkbg: "#0B1120",
        cardDark: "#111827",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
}

export default config