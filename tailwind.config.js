/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        slate: {
          950: '#020617', // Midnight Navy
        },
        cyan: {
          500: '#06b6d4', // Neon Cyan
        }
      }
    },
  },
  plugins: [],
}
