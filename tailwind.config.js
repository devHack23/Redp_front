/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          500: '#FF0000',
          600: '#CC0000',
          700: '#990000',
        },
      },
    },
  },
  plugins: [],
}
