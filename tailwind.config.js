/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ais: {
          green:  '#9DC41A',
          lime:   '#B5D619',
          dark:   '#0F1A00',
          darker: '#0A1200',
        },
      },
    },
  },
  plugins: [],
}
