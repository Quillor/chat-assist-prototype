/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ca-bg': '#3a3a3a',
        'ca-sidebar': '#545454',
        'ca-hover': '#656565',
        'ca-blue': '#6699ff',
        'ca-blue-hover': '#6c98f8',
        'ca-text': '#ffffff',
        'ca-text-secondary': '#e0e3e8',
        'ca-panel': '#eff4ff',
        'ca-border': '#656565',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
