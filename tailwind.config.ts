import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        surface: '#111113',
        border: '#27272A',
        accent: '#7F77DD',
        'accent-glow': 'rgba(127,119,221,0.25)',
        'text-primary': '#FAFAFA',
        'text-muted': '#A1A1AA',
        resolved: '#1D9E75',
        open: '#E24B4A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(127,119,221,0.4)',
        'glow-sm': '0 0 10px rgba(127,119,221,0.3)',
      },
      animation: {
        'bob': 'bob 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(127,119,221,0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(127,119,221,0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
