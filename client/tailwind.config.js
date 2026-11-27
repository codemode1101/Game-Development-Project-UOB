/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'animate-lightsaber-glow',
    'animate-force-glow',
    'animate-death-star-pulse',
    'animate-hyperspace',
    'animate-crawl',
    'font-orbitron',
    'text-sw-gold',
    'text-sw-cyan',
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
      },
      colors: {
        ocean: {
          50: '#ecfeff',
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
        abyss: {
          800: '#0f172a',
          900: '#0a1120',
          950: '#050b14',
        },
        sw: {
          gold: '#ffe81f',
          cyan: '#22d3ee',
        }
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'lightsaber-glow': 'lightsaberGlow 2.5s ease-in-out infinite',
        'force-glow': 'forceLightningGlow 2s ease-in-out infinite',
        'death-star-pulse': 'deathStarPulse 2s ease-out infinite',
        'hyperspace': 'hyperspaceFlash 1.5s ease-in-out infinite',
        'crawl': 'crawlText 18s linear forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        lightsaberGlow: {
          '0%, 100%': { textShadow: '0 0 10px #ffe81f, 0 0 25px #ffe81faa', color: '#ffe81f' },
          '50%': { textShadow: '0 0 20px #ffe81f, 0 0 50px #ffe81fcc', color: '#fff9a0' },
        },
        forceLightningGlow: {
          '0%, 100%': { textShadow: '0 0 8px #22d3ee, 0 0 20px #22d3ee88' },
          '50%': { textShadow: '0 0 18px #22d3ee, 0 0 40px #22d3eebb' },
        },
        deathStarPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,232,31,0.4)' },
          '50%': { boxShadow: '0 0 0 20px rgba(255,232,31,0)' },
        },
        hyperspaceFlash: {
          '0%': { opacity: '0', transform: 'scaleX(1)' },
          '50%': { opacity: '1', transform: 'scaleX(1.4)' },
          '100%': { opacity: '0', transform: 'scaleX(1)' },
        },
        crawlText: {
          '0%': { transform: 'translateY(100%) perspective(300px) rotateX(20deg)', opacity: '0' },
          '5%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-200%) perspective(300px) rotateX(20deg)', opacity: '0' },
        },
      }
    },
  },
  plugins: [],
}
