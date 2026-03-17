/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "var(--navy-bg)",
        charcoal: "var(--charcoal-bg)",
        "neon-blue": "var(--neon-blue)",
        "neon-purple": "var(--neon-purple)",
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
