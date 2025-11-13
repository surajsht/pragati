/** @type {import('tailwindcss').Config} */
export default {
content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Roboto', 'sans-serif']
      },
      colors: {
        primary: "#2563EB",
        accent: "#22C55E",
        background: '#F9FAFB',
      }
    },
    container: {
      center: true,
      padding: '2rem',
    }
  },
  plugins: [],
}

