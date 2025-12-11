/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
      colors: {
        gold: '#D4AF37',
        'gold-light': '#F4D06F',
        'blue-deep': '#1A237E',
        'blue-dark': '#0D1B2A',
        parchment: '#FDFBF7',
        'parchment-dark': '#F0EAD6',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
