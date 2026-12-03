/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05070a",
        charcoal: "#0c1115",
        panel: "#121a20",
        neon: "#2bff88",
        cyan: "#22d3ee",
        alert: "#ff4d5e",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(43,255,136,.35), 0 0 32px -6px rgba(43,255,136,.35)",
        cyan: "0 0 0 1px rgba(34,211,238,.35), 0 0 32px -6px rgba(34,211,238,.3)",
      },
    },
  },
  plugins: [],
};
