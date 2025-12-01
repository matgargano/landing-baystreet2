/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#FFE8D1',
          secondary: '#568EA3',
          accent: '#68C3DF',
          tertiary: '#826251'
        }
      },
      fontFamily: {
        'heading': ['EB Garamond', 'serif'],
        'body': ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}