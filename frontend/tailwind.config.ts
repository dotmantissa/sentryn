import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--bg-card)",
        text: "var(--text)",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        "accent-mid": "var(--accent-mid)"
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        serif: ["var(--font-serif)"]
      }
    }
  },
  plugins: []
} satisfies Config;
