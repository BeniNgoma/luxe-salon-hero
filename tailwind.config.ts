import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background:  '#FFF8F6',
        'rose-gold':  '#D4A373',
        'rose-deep':  '#B8864A',
        'soft-pink':  '#F8EDEB',
        blush:        '#F2D9D3',
        dark:         '#1A1A1A',
        'dark-60':    'rgba(26,26,26,0.6)',
        'dark-40':    'rgba(26,26,26,0.4)',
      },
      fontFamily: {
        cormorant:   ['var(--font-cormorant)', 'Georgia', 'serif'],
        script:      ['var(--font-script)', 'cursive'],
        sans:        ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'rose':   '0 12px 40px rgba(212,163,115,0.30)',
        'rose-sm':'0 4px 16px rgba(212,163,115,0.20)',
        'glass':  '0 8px 32px rgba(0,0,0,0.08)',
        'glass-lg':'0 20px 60px rgba(0,0,0,0.12)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'rose-shimmer':    'linear-gradient(135deg, #D4A373 0%, #E8C49A 50%, #D4A373 100%)',
      },
    },
  },
  plugins: [],
}

export default config
