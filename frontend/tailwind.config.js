/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#0f0f10',
          900: '#141415',
          850: '#19191b',
          800: '#232325',
          700: '#333336',
          600: '#525252',
          500: '#737373',
          400: '#85858b',
          300: '#a1a1a6',
          200: '#d4d4d8',
          100: '#ededed',
        },
        ivory: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
        },
        coral: {
          50: '#fff5f2',
          100: '#ffe6de',
          200: '#ffcab8',
          300: '#ffa082',
          400: '#ff6b3d',
          500: '#e54d1e',
          600: '#c73a0f',
          700: '#9e2c0a',
        },
        brand: {
          orange: '#e54d1e',
          dark: '#0f0f10',
          sidebar: '#0f0f10',
          surface: '#ffffff',
          canvas: '#fafafa',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'unslop': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(0, 0, 0, 0.04)',
        'float': '0 8px 24px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
