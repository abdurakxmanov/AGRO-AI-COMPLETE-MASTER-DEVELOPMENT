/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        forest: {
          50: '#f0f7f4',
          100: '#dcebe3',
          200: '#bbd7c9',
          300: '#8fbba7',
          400: '#629a81',
          500: '#437d65',
          600: '#336450',
          700: '#2b5142',
          800: '#254237',
          900: '#20372f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.04), 0 1px 2px -1px rgba(0,0,0,0.04)',
        panel: '0 4px 24px -4px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
