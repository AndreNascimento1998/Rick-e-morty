/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        originalSurfer: ["Original Surfer", "cursive"],
      },
      colors: {
        "text-default": "#ffffff",
        "bg-default": "#040C2A",
        "text-card": "#333333",
        primary: "#00b5cc",
        secondary: "#00d4aa",
        hover: "#00ff88",
      },
    },
  },
  plugins: [],
}