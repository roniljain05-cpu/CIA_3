/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', 'ui-sans-serif', 'system-ui'],
        body: ['Barlow', 'ui-sans-serif', 'system-ui'],
        heading: ['Instrument Serif', 'serif'],
      },
      colors: {
        slateNight: '#0f172a',
        violetPrime: '#8b5cf6',
        cyanPrime: '#06b6d4',
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.28)',
        cyanGlow: '0 0 36px rgba(6, 182, 212, 0.24)',
      },
    },
  },
  plugins: [],
};
