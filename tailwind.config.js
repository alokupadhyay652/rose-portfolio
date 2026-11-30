/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        roseBg: "#0A0A0A",
        roseSurface: "#111111",
        roseCrimson: "#8B0033",
        roseMagenta: "#D6336C",
        roseNeon: "#FF4F81",
        roseBlush: "#FFC0CB",
        roseGold: "#FFD700",
      },
      boxShadow: {
        roseGlow: "0 0 25px rgba(255, 79, 129, 0.35)",
        goldGlow: "0 0 20px rgba(255, 215, 0, 0.25)",
      },
    },
  },
  plugins: [],
};

