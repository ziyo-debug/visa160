/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F4C81',
        primaryDark: '#0A355C',
        accent: '#148A5B',
        ink: '#102033',
        muted: '#5C6B7A',
        surface: '#F5F7FA',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 76, 129, 0.10)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
