/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F4C81",
          light: "#1e68a3",
          dark: "#0a365c",
        },
        secondary: {
          DEFAULT: "#1A936F",
          light: "#24c997",
          dark: "#116048",
        },
        accent: {
          DEFAULT: "#00A8E8",
          light: "#4fd3ff",
          dark: "#0075a3",
        },
        background: "#F8FAFC",
        text: "#1E293B",
        lightGray: "#E5E7EB",
      },
      fontFamily: {
        heading: ["'Plus Jakarta Sans'", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        premium: "0 4px 30px rgba(0, 0, 0, 0.03)",
        glass: "0 8px 32px 0 rgba(15, 76, 129, 0.08)",
      },
    },
  },
  plugins: [],
}
