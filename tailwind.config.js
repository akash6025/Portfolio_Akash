/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        'card-hover': 'rgb(var(--card-hover) / <alpha-value>)',
        subtle: 'rgb(var(--subtle) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        'fg-muted': 'rgb(var(--fg-muted) / <alpha-value>)',
        'fg-soft': 'rgb(var(--fg-soft) / <alpha-value>)',
        coral: 'rgb(var(--accent) / <alpha-value>)',
        'coral-2': 'rgb(var(--accent-2) / <alpha-value>)',
        'coral-contrast': 'rgb(var(--accent-contrast) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(var(--accent-rgb), 0.45)',
        'glass-dark': '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 60px -24px rgba(0,0,0,0.75)',
        'glass-light': '0 1px 0 0 rgba(255,255,255,0.8) inset, 0 20px 44px -24px rgba(20,20,28,0.16)',
      },
      animation: {
        'aurora-1': 'aurora1 16s ease-in-out infinite alternate',
        'aurora-2': 'aurora2 20s ease-in-out infinite alternate',
        'aurora-3': 'aurora3 24s ease-in-out infinite alternate',
        'packet': 'packet 1.6s linear infinite',
      },
      keyframes: {
        aurora1: {
          '0%': { transform: 'translate(0%, 0%) scale(1)' },
          '100%': { transform: 'translate(12%, 10%) scale(1.18)' },
        },
        aurora2: {
          '0%': { transform: 'translate(0%, 0%) scale(1.08)' },
          '100%': { transform: 'translate(-14%, 8%) scale(0.95)' },
        },
        aurora3: {
          '0%': { transform: 'translate(0%, 0%) scale(0.96)' },
          '100%': { transform: 'translate(8%, -12%) scale(1.15)' },
        },
        packet: {
          to: { strokeDashoffset: '-28' },
        },
      },
    },
  },
  plugins: [],
};
