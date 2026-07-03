/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#150F0C',
          light: '#1F1712',
          lighter: '#2A1F18',
        },
        ember: {
          DEFAULT: '#D4A344',
          light: '#E8C177',
          dark: '#A87E2C',
        },
        tandoor: {
          DEFAULT: '#A6341C',
          light: '#C74A2E',
          dark: '#7A2513',
        },
        basmati: {
          DEFAULT: '#F1E7D3',
          dim: '#DCCEB2',
        },
        smoke: '#8A7C6E',
        maroon: '#3D1410',
      },
      fontFamily: {
        display: ['"Marcellus"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        arabic: ['"Amiri"', 'serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        rise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '15%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-140px) scale(1.8)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        rise: 'rise 6s ease-in infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
