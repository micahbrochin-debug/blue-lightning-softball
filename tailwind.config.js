/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'columbia-blue': '#6CA0DC',
        'navy': '#0A2342',
        'lightning-gold': '#FFD700',
      },
      fontFamily: {
        'fun': ['Comic Sans MS', 'cursive', 'sans-serif'],
      },
    },
  },
  plugins: [],
}