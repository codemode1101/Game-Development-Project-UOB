/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'animate-fish-glow',
    'animate-bio-glow',
    'animate-coral-pulse',
    'animate-bubble',
    'animate-float',
    'text-nemo-coral',
    'text-nemo-cyan',
    'text-nemo-sandy',
  ],
  theme: {
    extend: {
      colors: {
        nemo: {
          coral:  '#ff6b35',
          orange: '#ff8c42',
          sandy:  '#f4c842',
          cyan:   '#00d4e8',
          teal:   '#00b4cc',
          deep:   '#010d1a',
          mid:    '#01152b',
          surface:'#012d5a',
        },
        ocean: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
      },
      animation: {
        'pulse-fast':    'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
        'float':         'floatSubtle 4.5s ease-in-out infinite',
        'fish-glow':     'fishGlow 2.5s ease-in-out infinite',
        'bio-glow':      'bioGlow 2s ease-in-out infinite',
        'coral-pulse':   'coralPulse 2.2s ease-out infinite',
        'bubble':        'bubbleRise linear infinite',
      },
      keyframes: {
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        fishGlow: {
          '0%, 100%': { textShadow: '0 0 10px #ff6b35, 0 0 25px rgba(255,107,53,0.6)', color: '#ff6b35' },
          '50%':      { textShadow: '0 0 22px #ff8c42, 0 0 55px rgba(255,140,66,0.7)',  color: '#ffa45b' },
        },
        bioGlow: {
          '0%, 100%': { textShadow: '0 0 8px #00d4e8, 0 0 20px rgba(0,212,232,0.5)' },
          '50%':      { textShadow: '0 0 18px #00d4e8, 0 0 45px rgba(0,212,232,0.7)' },
        },
        coralPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,107,53,0.4)' },
          '50%':      { boxShadow: '0 0 0 16px rgba(255,107,53,0)' },
        },
        bubbleRise: {
          '0%':   { transform: 'translateY(0) scale(0.85)',   opacity: '0.1' },
          '20%':  { opacity: '0.5' },
          '50%':  { transform: 'translateY(-50vh) translateX(14px) scale(1.05)' },
          '80%':  { opacity: '0.35' },
          '100%': { transform: 'translateY(-110vh) translateX(-10px) scale(1.15)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
