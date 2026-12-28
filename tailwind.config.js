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
          soft: '#1F1F1D',
          muted: '#3D3B35',
          subtle: '#57544C',
        },
        // High-contrast secondary tones for dark (#141413) sections (WCAG AA+)
        chalk: {
          DEFAULT: '#F5F2EB',
          soft: '#DDD9CE',
          muted: '#BEB9AD',
          subtle: '#A8A295',
        },
        line: {
          light: '#CFC9B9',
          dark: 'rgba(245, 242, 235, 0.2)',
        },
        cobalt: {
          DEFAULT: '#1E40AF',
          bright: '#2553E8',
          soft: '#9BB3FF',
          tint: '#E8ECF9',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
