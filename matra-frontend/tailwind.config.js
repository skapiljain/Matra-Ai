/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          bg: '#0D110F',
          card: '#161C19',
          border: 'rgba(250, 246, 240, 0.1)',
          forest: '#1E3F20',
          forestLight: '#2A542C',
          cream: '#FAF6F0',
          terracotta: '#B35428',
          amber: '#E5A024',
          muted: '#A2AC9E'
        }
      },
      fontFamily: {
        sans: ['"Times New Roman"', 'Times', 'serif'],
        heading: ['"Times New Roman"', 'Times', 'serif'],
        serif: ['"Times New Roman"', 'Times', 'serif'],
      }
    },
  },
  plugins: [],
}
