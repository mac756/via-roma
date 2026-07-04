import type { Config } from 'tailwindcss';

/**
 * Via Roma — Roman-themed design tokens.
 * Palette built around parchment, imperial porphyry red, marble, and bronze.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Parchment — base surfaces
        parchment: {
          50: '#fbf6ea',
          100: '#f5ecd6',
          200: '#ecdcb6',
          300: '#e0c98b',
          400: '#d4b663',
        },
        // Marble — neutral stone tones
        marble: {
          50: '#f7f5f0',
          100: '#ece7db',
          200: '#d9d1bf',
          300: '#bfb6a0',
          400: '#9e9580',
          500: '#7c7464',
          600: '#5d5749',
          700: '#3f3a31',
          800: '#2a261f',
          900: '#1a1712',
        },
        // Imperial porphyry — the signature Roman red
        porphyry: {
          50: '#fbeae7',
          100: '#f6cfc8',
          200: '#e9a298',
          300: '#d97363',
          400: '#c14b39',
          500: '#a13428',
          600: '#7e2720',
          700: '#5d1d19',
          800: '#3f1513',
          900: '#260d0b',
        },
        // Bronze — metallic accents
        bronze: {
          300: '#d9b25e',
          400: '#c69940',
          500: '#a87d2b',
          600: '#83611f',
        },
        // Per-resource accents
        wealth: '#c69940',     // gold/bronze
        influence: '#83611f',  // deep bronze/brown
        might: '#a13428',      // porphyry red
        stability: '#5d7d5e',  // weathered olive/stone
      },
      fontFamily: {
        // Cinzel — carved-capital display face; EB Garamond — body serif.
        display: ['var(--font-cinzel)', 'Cinzel', 'serif'],
        body: ['var(--font-garamond)', 'EB Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        // Deep inset shadow used for stone slab cards
        slab: 'inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -3px 6px rgba(0,0,0,0.35), 0 8px 24px -8px rgba(0,0,0,0.4)',
        emboss: '0 1px 0 rgba(255,255,255,0.5), 0 -1px 0 rgba(0,0,0,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in-slow': 'fadeIn 1.2s ease-out both',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'bar-grow': 'barGrow 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-subtle': 'floatSubtle 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
        'ember': 'ember 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        barGrow: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        floatSubtle: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        ember: {
          '0%,100%': { opacity: '0.6', filter: 'brightness(1)' },
          '50%': { opacity: '1', filter: 'brightness(1.3)' },
        },
      },
      backgroundImage: {
        'parchment-texture':
          "radial-gradient(ellipse at 20% 10%, rgba(255,250,235,0.6), transparent 55%)," +
          "radial-gradient(ellipse at 80% 90%, rgba(120,90,40,0.18), transparent 60%)," +
          "linear-gradient(160deg, #f5ecd6 0%, #ecdcb6 50%, #e0c98b 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
