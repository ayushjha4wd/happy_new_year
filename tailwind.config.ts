import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#070B16',
          900: '#0B1020',
          850: '#10162B',
          800: '#161E38',
        },
        champagne: {
          200: '#F8E9C8',
          300: '#F3D9A4',
          400: '#E6C792',
          500: '#D4AC6D',
        },
        mutedRose: {
          200: '#EBD3D5',
          300: '#D9B1B6',
          400: '#C9959B',
          500: '#A9757D',
        },
        ivory: {
          50: '#FCF9F4',
          100: '#F6F0E6',
          200: '#ECE2D3',
        },
        lavender: {
          200: '#DBD4EA',
          300: '#C2B8D8',
          400: '#A99FC4',
          500: '#7E729E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      letterSpacing: {
        editorial: '0.22em',
      },
    },
  },
  plugins: [],
};

export default config;
