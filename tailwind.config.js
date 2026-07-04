/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#07111f',
        brand: { 50: '#ecfdf8', 100: '#d1faee', 400: '#34d3a3', 500: '#10b981', 600: '#059669', 700: '#047857' },
        gold: '#f6c453',
      },
      boxShadow: { glow: '0 20px 70px -25px rgba(16,185,129,.45)' },
      backgroundImage: { grid: 'linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px), linear-gradient(90deg,rgba(148,163,184,.08) 1px, transparent 1px)' },
    },
  },
  plugins: [],
}
