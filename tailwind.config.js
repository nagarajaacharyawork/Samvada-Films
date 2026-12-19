/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { serif: ['"Instrument Serif"', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: { ink: '#07080c', brand: '#4457f0', soft: '#9fabff', mist: '#9aa0b8' },
      keyframes: {
        up: { to: { transform: 'translateY(-25%)' } },
        down: { from: { transform: 'translateY(-25%)' }, to: { transform: 'translateY(0)' } },
        left: { to: { transform: 'translateX(-50%)' } },
        right: { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        up: 'up 60s linear infinite',
        down: 'down 70s linear infinite', left: 'left 70s linear infinite', right: 'right 80s linear infinite' },
    },
  },
  plugins: [],
}
