import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: {
          950: '#210610',
          900: '#350B1B',
          800: '#490F24',
          700: '#5C142D',
        },
        crimson: {
          600: '#8F2444',
          500: '#A63053',
          400: '#BF4A6B',
        },
        dustyRose: {
          200: '#F0D5DC',
          300: '#E2B4BF',
          400: '#D69AA9',
          500: '#BA7586',
        },
        blush: {
          100: '#FBF0F2',
          200: '#F0C9D1',
          300: '#E6B2BE',
        },
        champagne: {
          200: '#F5E4BE',
          300: '#E8CC95',
          400: '#D8B779',
          500: '#B99556',
        },
        warmIvory: {
          50: '#FFFAF5',
          100: '#FFF5ED',
          200: '#F6E6DA',
          300: '#EBD3C4',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        hand: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
      },
      letterSpacing: {
        cinematic: '0.24em',
      },
    },
  },
  plugins: [],
};

export default config;
