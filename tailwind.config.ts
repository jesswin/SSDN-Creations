import type { Config } from 'tailwindcss'

export default {
  content: ['./components/**/*.vue', './layouts/**/*.vue', './pages/**/*.vue', './app.vue', './error.vue'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        ink: '#141210',
        gold: '#B8955A', // decorative only (hairlines, rules); fails 4.5:1 as text on ivory
        'gold-ink': '#7A5E34', // gold-toned text on ivory, 5.6:1
        stone: '#5E5850', // secondary text on ivory, 6.5:1
        line: '#E5DFD5', // hairline dividers
        sand: '#EFE9DF', // photo placeholders
        'ivory-dim': '#CFC8BD', // secondary text on ink, 10:1
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
      },
      maxWidth: {
        page: '84rem',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(.22,.61,.36,1)',
      },
    },
  },
  plugins: [],
} satisfies Config
