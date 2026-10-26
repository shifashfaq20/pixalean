import type { Config } from 'tailwindcss';

// Brand tokens live here so Tailwind utilities (bg-pink, text-plum, font-display…)
// match the custom CSS in app/globals.css.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pink: { DEFAULT: '#D12F70', bright: '#E0367A', soft: '#F6B3CF' },
        lilac: { DEFAULT: '#E8E0FA', deep: '#C9B8F2' },
        blue: { DEFAULT: '#2E44E6', soft: '#5B6CF0' },
        navy: '#141A4A',
        beige: { DEFAULT: '#F3ECE2', deep: '#E7DCCD' },
      },
      fontFamily: {
        display: ['var(--font-unbounded)', 'Arial Black', 'system-ui', 'sans-serif'],
        body: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
      },
      screens: { desk: '900px' },
    },
  },
  plugins: [],
};
export default config;
