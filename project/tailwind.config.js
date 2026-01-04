/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fefef0',
          100: '#ffffdd',
          200: '#ffffbf',
          300: '#ffff9d',
          400: '#ffff6b',
          500: '#ffff00',
          600: '#e6e600',
          700: '#cccc00',
          800: '#999900',
          900: '#666600',
        },
        accent: {
          dark: '#1a1a1a',
          light: '#ffffff',
        },
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c3d66',
        },
      },
    },
  },
  plugins: [],
};
