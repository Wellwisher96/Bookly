/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'book-gray': '#f8f9fa',
        'book-beige': '#f9f4ee',
        'book-dark': '#333333',
        'book-accent': '#c6a87c',
      }
    },
  },
  plugins: [],
}
