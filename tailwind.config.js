/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F2EB',
          warm: '#ECE8DF',
          soft: '#FAF8F3',
        },
        ink: {
          DEFAULT: '#141413',
          soft: '#21211F',
          muted: '#4A4842',
          subtle: '#6E6B62',
        },
        line: {
          light: '#D9D4C7',
          dark: 'rgba(245, 242, 235, 0.14)',
        },
        cobalt: {
          DEFAULT: '#1E40AF',
          bright: '#2553E8',
          soft: '#8BA7FF',
          tint: '#E8ECF9',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
