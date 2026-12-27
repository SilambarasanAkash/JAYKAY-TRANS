/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: '#176B45',
          deep: '#064E3B',
          lime: '#A3E635',
          surface: '#F5F8F5',
          ink: '#17251E',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        lead: ['"Plus Jakarta Sans"', 'Manrope', 'Inter', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      boxShadow: {
        corporate: '0 12px 32px -12px rgba(6, 78, 59, 0.14)',
        elevated: '0 20px 45px -15px rgba(23, 37, 30, 0.18)',
      },
    },
  },
  plugins: [],
};
