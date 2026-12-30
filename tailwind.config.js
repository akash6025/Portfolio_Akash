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
        void: 'rgb(var(--bg-void) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface) / <alpha-value>)',
        tile: 'rgb(var(--bg-tile) / <alpha-value>)',
        hairline: 'var(--border-hairline)',
        'hairline-strong': 'var(--border-strong)',
        chalk: 'rgb(var(--ink-chalk) / <alpha-value>)',
        ash: 'rgb(var(--ink-ash) / <alpha-value>)',
        dim: 'rgb(var(--ink-dim) / <alpha-value>)',
        signal: 'rgb(var(--accent-1) / <alpha-value>)',
        'signal-2': 'rgb(var(--accent-2) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'glow-drift': 'glowDrift 14s ease-in-out infinite alternate',
        'glow-drift-2': 'glowDrift2 18s ease-in-out infinite alternate',
      },
      keyframes: {
        glowDrift: {
          '0%': { transform: 'translate(0%, 0%) scale(1)' },
          '100%': { transform: 'translate(10%, 8%) scale(1.15)' },
        },
        glowDrift2: {
          '0%': { transform: 'translate(0%, 0%) scale(1.05)' },
          '100%': { transform: 'translate(-12%, -6%) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};
