/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      /* ============================= */
      /* COLOR SYSTEM (Modern Bold) */
      /* ============================= */

      colors: {
        bgPrimary: "#0B1418",
        bgSecondary: "#071015",

        surface: "#152428",
        surfaceSoft: "#1C3236",
        surfaceElevated: "#234448",

        accent: "#5C8374",
        accentStrong: "#6FAF99",

        textPrimary: "#FFFFFF",
        textSecondary: "#E6F2EE",
        textMuted: "#9FBDB4",
      },

      /* ============================= */
      /* TYPOGRAPHY */
      /* ============================= */

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },

      letterSpacing: {
        tightPlus: "-0.015em",
      },

      /* ============================= */
      /* DEPTH SYSTEM */
      /* ============================= */

      boxShadow: {
        depth1: "0 4px 12px rgba(0,0,0,0.35)",
        depth2: "0 12px 28px rgba(0,0,0,0.45)",
        depth3: "0 25px 60px rgba(0,0,0,0.6)",
        accentGlow:
          "0 0 0 1px rgba(92,131,116,0.25), 0 8px 30px rgba(0,0,0,0.5)",
      },

      /* ============================= */
      /* RADIUS */
      /* ============================= */

      borderRadius: {
        xl2: "1rem",
        "2xl": "1.25rem",
      },

      /* ============================= */
      /* MOTION */
      /* ============================= */

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

