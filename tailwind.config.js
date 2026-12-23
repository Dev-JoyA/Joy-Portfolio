/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#F3F4F6",
        muted: "#A7B0C0",
        paper: "#111827",
        tint: "#182235",
        night: "#0B111E",
        rule: "#334155",
        teal: { DEFAULT: "#2DD4BF", bright: "#5EEAD4" },
        signal: "#FCD34D",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
