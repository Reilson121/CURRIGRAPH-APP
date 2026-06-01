/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#00E5FF',
          teal: '#00BFA5',
          blue: '#0288D1',
        },
        surface: {
          900: '#0A0E1A',
          800: '#0D1225',
          700: '#111827',
          600: '#1A2035',
          500: '#1E2640',
          400: '#243050',
        },
        node: {
          active: '#00E5FF',
          visited: '#7C3AED',
          queued: '#00BFA5',
          default: '#1E2640',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Syne', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0,229,255,0.3)',
        'glow-teal': '0 0 20px rgba(0,191,165,0.3)',
        'glow-sm': '0 0 10px rgba(0,229,255,0.15)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.4s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0,229,255,0.2)' },
          '50%': { boxShadow: '0 0 25px rgba(0,229,255,0.5)' },
        },
        'slide-in': {
          from: { transform: 'translateX(-10px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}