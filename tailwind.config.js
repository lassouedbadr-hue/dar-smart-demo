/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f7f4',
          100: '#e0ece5',
          200: '#c2d9cd',
          300: '#96bda9',
          400: '#689d81',
          500: '#488065',
          600: '#36654f',
          700: '#2c5140',
          800: '#244134',
          900: '#1d352b',
          950: '#101e18',
        },
        ivory: {
          50: '#fdfcf9',
          100: '#faf7f0',
          200: '#f4efe3',
          300: '#eae2cf',
          400: '#ddcfb3',
        },
        gold: {
          100: '#f7edd8',
          200: '#eedcb2',
          300: '#e3c684',
          400: '#d4ac57',
          500: '#c39a41',
          600: '#a67d31',
          700: '#856229',
        },
      },
      fontFamily: {
        arabic: ['Cairo', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'slide-in-right': 'slide-in-right 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};
