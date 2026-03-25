/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8b5cf6', // Violet 500
        secondary: '#4c1d95', // Violet 900
        accent: '#2dd4bf', // Teal 400
        dark: '#0f172a', // Slate 900
        darker: '#020617', // Slate 950
        panel: '#1e293b', // Slate 800
      }
    },
  },
  plugins: [],
}
