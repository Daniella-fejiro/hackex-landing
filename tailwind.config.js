
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        hackex: {
          bg: "var(--hackex-bg)",
          panel: "var(--hackex-panel)",
          green: "var(--hackex-green)",
          hover: "var(--hackex-hover)",
          text: "var(--hackex-text)",
          muted: "var(--hackex-muted)",
          border: "var(--hackex-border)",
        },
      },
      fontFamily: {
        sans: ["var(--font-main)", "sans-serif"],
        heading: ["var(--font-main)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
